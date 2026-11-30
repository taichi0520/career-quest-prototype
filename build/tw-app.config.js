module.exports = {
  content: ['./app.html'],
  theme: { extend: {
    fontFamily: { sans: ['"Noto Sans JP"','system-ui','sans-serif'], display: ['"Noto Sans JP"','sans-serif'] },
    colors: {
      quest: { 50:'#eef3fa',100:'#dce6f4',200:'#b9cce8',500:'#3a6bb5',600:'#1f4e8c',700:'#173d70',900:'#0f2342' },
      spark: { 400:'#d9a441', 500:'#9a6212' },
      mint: { 400:'#5fa58f', 500:'#2f7d6b' },
      pink: { 400:'#9a6212' }
    },
    keyframes: {
      pop: { '0%':{ transform:'scale(.94)', opacity:0 }, '100%':{ transform:'scale(1)', opacity:1 } },
      slideup: { '0%':{ transform:'translateY(100%)' }, '100%':{ transform:'translateY(0)' } },
      toast: { '0%':{ transform:'translateY(-12px)', opacity:0 }, '15%,85%':{ transform:'translateY(0)', opacity:1 }, '100%':{ transform:'translateY(-12px)', opacity:0 } }
    },
    animation: { pop:'pop .3s ease-out both', slideup:'slideup .3s cubic-bezier(.2,.8,.2,1) both', toast:'toast 1.8s ease both' }
  }}
}
