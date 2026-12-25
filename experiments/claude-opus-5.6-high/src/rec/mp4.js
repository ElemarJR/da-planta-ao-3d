// Minimal MP4 writer for one H.264 track: media data first, index last. Media lives in Blobs so long films do not fill the JS heap.
const u32=v=>[v>>>24&255,v>>>16&255,v>>>8&255,v&255],u16=v=>[v>>8&255,v&255],s=t=>[...t].map(c=>c.charCodeAt(0)),z=n=>Array(n).fill(0);
const box=(t,...p)=>{let n=8;for(const q of p)n+=q.length;const o=new Uint8Array(n);o.set(u32(n));o.set(s(t),4);let k=8;for(const q of p){o.set(q,k);k+=q.length}return o};
const tab=(t,rows,w)=>{const b=new Uint8Array(8+8+rows.length*w*4),d=new DataView(b.buffer);d.setUint32(0,b.length);b.set(s(t),4);d.setUint32(12,rows.length);let k=16;for(const r of rows)for(const v of(w===1?[r]:r)){d.setUint32(k,v);k+=4}return b};
export class Mp4{
  constructor(w,h,fps){Object.assign(this,{w,h,fps,parts:[],buf:[],bn:0,size:[],key:[],cts:[],cfg:null})}
  add(chunk,meta){if(meta&&meta.decoderConfig&&!this.cfg)this.cfg=new Uint8Array(meta.decoderConfig.description);const b=new Uint8Array(chunk.byteLength);chunk.copyTo(b);if(chunk.type==='key')this.key.push(this.size.length+1);this.size.push(b.length);this.cts.push(Math.round(chunk.timestamp*this.fps/1e6));this.buf.push(b);this.bn+=b.length;if(this.bn>48e6)this.flush()}
  flush(){if(this.bn){this.parts.push(new Blob(this.buf));this.buf=[];this.bn=0}}
  finish(){this.flush();const n=this.size.length,T=this.fps*1000,D=1000,dur=n*D,{w,h}=this;const total=this.size.reduce((a,b)=>a+b,0);const ftyp=box('ftyp',s('isom'),u32(512),s('isomiso2avc1mp41'));const mh=new Uint8Array(16);{const v=new DataView(mh.buffer);v.setUint32(0,1);mh.set(s('mdat'),4);v.setBigUint64(8,BigInt(total+16))}
    const mat=[...u32(65536),...z(12),...u32(65536),...z(12),...u32(0x40000000)];
    const per=30,co=[],ns=Math.ceil(n/per);let off=ftyp.length+16;for(let c=0;c<ns;c++){co.push(off);for(let i=c*per;i<Math.min(n,(c+1)*per);i++)off+=this.size[i]}
    const co64=new Uint8Array(16+co.length*8);{const v=new DataView(co64.buffer);v.setUint32(0,co64.length);co64.set(s('co64'),4);v.setUint32(12,co.length);co.forEach((o,i)=>v.setBigUint64(16+i*8,BigInt(o)))}
    const stsc=n%per&&ns>1?[[1,per,1],[ns,n%per,1]]:[[1,ns>1?per:n,1]];const reord=this.cts.some((c,i)=>c!==i),sh=reord?Math.max(...this.cts.map((c,i)=>i-c)):0;
    const stsz=new Uint8Array(20+n*4);{const v=new DataView(stsz.buffer);v.setUint32(0,stsz.length);stsz.set(s('stsz'),4);v.setUint32(16,n);this.size.forEach((q,i)=>v.setUint32(20+i*4,q))}
    const avc1=box('avc1',z(6),u16(1),z(16),u16(w),u16(h),u32(0x480000),u32(0x480000),z(4),u16(1),z(32),u16(24),[255,255],box('avcC',this.cfg),box('colr',s('nclx'),u16(1),u16(1),u16(1),[0]));
    const stbl=box('stbl',box('stsd',z(4),u32(1),avc1),tab('stts',[[n,D]],2),...(reord?[tab('ctts',this.cts.map((c,i)=>[1,(c-i+sh)*D]),2)]:[]),tab('stss',this.key,1),tab('stsc',stsc,3),stsz,co64);
    const moov=box('moov',box('mvhd',z(12),u32(T),u32(dur),u32(65536),u16(256),z(10),mat,z(24),u32(2)),box('trak',box('tkhd',[0,0,0,3],z(8),u32(1),z(4),u32(dur),z(8),z(8),mat,u32(w*65536),u32(h*65536)),box('mdia',box('mdhd',z(12),u32(T),u32(dur),[0x55,0xc4,0,0]),box('hdlr',z(8),s('vide'),z(12),s('Video\0')),box('minf',box('vmhd',[0,0,0,1],z(8)),box('dinf',box('dref',z(4),u32(1),box('url ',[0,0,0,1]))),stbl))));
    return new Blob([ftyp,mh,...this.parts,moov],{type:'video/mp4'})}
}
