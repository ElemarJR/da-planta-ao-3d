import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MaterialLibrary } from '../materials/MaterialLibrary';

/**
 * Merges static meshes inside a container by their MaterialLibrary key,
 * reducing thousands of individual draw calls to ~20–40 batched draw calls
 * while preserving castShadow/receiveShadow and Architectural Maquette material switching.
 */
export function batchStaticGroup(
  group: THREE.Group,
  mats: MaterialLibrary,
  excludeSet?: Set<THREE.Object3D>
): void {
  group.updateMatrixWorld(true);
  const invGroup = new THREE.Matrix4().copy(group.matrixWorld).invert();

  // Map mesh -> material key from MaterialLibrary registry
  const meshToKey = new Map<THREE.Mesh, string>();
  for (const entry of mats.meshRegistry) {
    meshToKey.set(entry.mesh, entry.key);
  }

  interface Bucket {
    key: string;
    castShadow: boolean;
    receiveShadow: boolean;
    geos: THREE.BufferGeometry[];
  }
  const buckets = new Map<string, Bucket>();
  const toRemove: THREE.Mesh[] = [];

  const isExcluded = (obj: THREE.Object3D): boolean => {
    let cur: THREE.Object3D | null = obj;
    while (cur && cur !== group) {
      if (excludeSet?.has(cur)) return true;
      cur = cur.parent;
    }
    return false;
  };

  group.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    if (isExcluded(obj)) return;
    const key = meshToKey.get(obj);
    if (!key) return; // keep non-library meshes (e.g., contact shadow planes) intact or handle separately

    let g = obj.geometry.clone();
    if (g.index) g = g.toNonIndexed();
    // Ensure consistent attributes (position, normal, uv)
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const count = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    // Strip any extra attributes so mergeGeometries never rejects a pair
    for (const attr of Object.keys(g.attributes)) {
      if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') {
        g.deleteAttribute(attr);
      }
    }

    const relMat = new THREE.Matrix4().multiplyMatrices(invGroup, obj.matrixWorld);
    g.applyMatrix4(relMat);

    const bKey = `${key}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}`;
    let bucket = buckets.get(bKey);
    if (!bucket) {
      bucket = { key, castShadow: obj.castShadow, receiveShadow: obj.receiveShadow, geos: [] };
      buckets.set(bKey, bucket);
    }
    bucket.geos.push(g);
    toRemove.push(obj);
  });

  if (toRemove.length === 0) return;

  // Remove merged source meshes from scene & registry
  const removedSet = new Set<THREE.Mesh>(toRemove);
  for (const m of toRemove) {
    m.parent?.remove(m);
    m.geometry.dispose();
  }
  mats.meshRegistry = mats.meshRegistry.filter(e => !removedSet.has(e.mesh));

  // Create one merged mesh per bucket
  for (const bucket of buckets.values()) {
    const merged = mergeGeometries(bucket.geos, false);
    for (const g of bucket.geos) g.dispose();
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged);
    mesh.castShadow = bucket.castShadow;
    mesh.receiveShadow = bucket.receiveShadow;
    mesh.name = `batched_${bucket.key}`;
    mats.bindMesh(mesh, bucket.key);
    group.add(mesh);
  }
}
