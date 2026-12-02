/* SIRIO DEMO: standalone QR Version 1-L (alphanumeric, <=25 chars) and Code39. No network calls. */
(function (root) {
  'use strict';
  const alpha='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
  const code39={
   '0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn',
   '4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw',
   '8':'wnnwnnwnn','9':'nnwwnnwnn','A':'wnnnnwnnw','B':'nnwnnwnnw',
   'C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn',
   'G':'nnnnnwwnw','H':'wnnnnwwnn','I':'nnwnnwwnn','J':'nnnnwwwnn',
   'K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww',
   'O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn',
   'S':'nnwnnnwwn','T':'nnnnwnwwn','U':'wwnnnnnnw','V':'nwwnnnnnw',
   'W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn',
   '-':'nwnnnnwnw','*':'nwnnwnwnn'
  };
  function gfMul(x,y) {let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((y>>>i)&1)*x;}return z;}
  function remainder(data,degree=7){const div=Array(degree).fill(0);div[degree-1]=1;let root=1;
    for(let i=0;i<degree;i++){for(let j=0;j<degree;j++){div[j]=gfMul(div[j],root);if(j+1<degree)div[j]^=div[j+1];}root=gfMul(root,2);}
    const rem=Array(degree).fill(0);for(const b of data){const factor=b^rem.shift();rem.push(0);for(let i=0;i<degree;i++)rem[i]^=gfMul(div[i],factor);}return rem;}
  function qrMatrix(text){const value=String(text).toUpperCase();if(value.length<1||value.length>25||[...value].some(c=>!alpha.includes(c)))throw Error('QR: usare 1–25 caratteri alfanumerici');
    const bits=[];const add=(n,len)=>{for(let i=len-1;i>=0;i--)bits.push((n>>>i)&1)};
    add(2,4);add(value.length,9);for(let i=0;i<value.length;i+=2){if(i+1<value.length)add(alpha.indexOf(value[i])*45+alpha.indexOf(value[i+1]),11);else add(alpha.indexOf(value[i]),6);}
    const cap=19*8;add(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);
    const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=b<<1|bits[i+j];data.push(b);}for(let n=0;data.length<19;n++)data.push(n%2?0x11:0xec);
    const bytes=data.concat(remainder(data));const src=[];for(const b of bytes)for(let i=7;i>=0;i--)src.push((b>>>i)&1);
    const size=21,mat=Array.from({length:size},()=>Array(size).fill(false)),func=Array.from({length:size},()=>Array(size).fill(false));
    function put(x,y,b){if(x<0||y<0||x>=size||y>=size)return;mat[y][x]=!!b;func[y][x]=true;}
    function finder(cx,cy){for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));put(cx+dx,cy+dy,d!==2&&d!==4);}}
    finder(3,3);finder(17,3);finder(3,17);
    for(let i=8;i<size-8;i++){put(6,i,i%2===0);put(i,6,i%2===0);}
    for(let i=0;i<=8;i++){put(8,i,false);put(i,8,false);}
    for(let i=0;i<8;i++){put(size-1-i,8,false);put(8,size-1-i,false);}
    put(8,size-8,true);
    let index=0;
    for(let right=size-1;right>=1;right-=2){if(right===6)right=5;
      for(let vert=0;vert<size;vert++) {const y=(((right+1)&2)===0)?size-1-vert:vert;
        for(let j=0;j<2;j++){const x=right-j;if(!func[y][x]){mat[y][x]=!!(src[index++]||0);if((x+y)%2===0)mat[y][x]=!mat[y][x];}}
      }
    }
    let bch=(1<<3);for(let i=0;i<10;i++)bch=(bch<<1)^(((bch>>>9)&1)*0x537);const fmt=((1<<3)<<10|bch)^0x5412;
    const bit=i=>((fmt>>>i)&1)!==0;
    for(let i=0;i<=5;i++){put(8,i,bit(i));put(i,8,bit(14-i));}
    put(8,7,bit(6));put(8,8,bit(7));put(7,8,bit(8));
    for(let i=9;i<15;i++)put(14-i,8,bit(i));
    for(let i=0;i<8;i++)put(size-1-i,8,bit(i));
    for(let i=8;i<15;i++)put(8,size-15+i,bit(i));
    put(8,size-8,true);
    // Timing modules at (8,6) and (6,8) are NOT format bits.
    put(8,6,true);put(6,8,true);
    return mat;
  }
  function qrSvg(value){const mat=qrMatrix(value);let rects='';for(let y=0;y<21;y++)for(let x=0;x<21;x++)if(mat[y][x])rects+=`<rect x="${x+4}" y="${y+4}" width="1" height="1"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" role="img" aria-label="QR Code ${String(value).replace(/[^A-Z0-9-]/gi,'')}"><rect width="29" height="29" fill="#fff"/><g fill="#111">${rects}</g></svg>`;
  }
  function barcodeSvg(value){const code=String(value).toUpperCase();if(!code||[...code].some(c=>!code39[c]||c==='*'))throw Error('Barcode: codice non compatibile Code39');
    let x=0,rect='';for(const ch of '*'+code+'*'){for(let i=0;i<9;i++){const w=code39[ch][i]==='w'?3:1;if(i%2===0)rect+=`<rect x="${x}" width="${w}" y="0" height="40"/>`;x+=w;}x+=1;}
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x} 40" role="img" aria-label="Barcode Code39"><g fill="#111">${rect}</g></svg>`;
  }
  root.SIRIO_CODES={qrMatrix,qrSvg,barcodeSvg};
})(typeof window!=='undefined'?window:globalThis);