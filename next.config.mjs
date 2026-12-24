/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {source:"/work/gym-academy",destination:"/work/gym",permanent:true},
      {source:"/work/vice-city-after-hours",destination:"/work/vice-city",permanent:true},
      {source:"/blog/inteligencia-artificial-ciberseguranca-novas-fronteiras-tecnologia",destination:"/blog/inteligencia-artificial-ciberseguranca-tecnologia",permanent:true},
      {source:"/blog/radar-tech-ia-futuro-mundo",destination:"/blog/ia-ciberseguranca-inovacoes-tecnologia",permanent:true},
      {source:"/blog/ia-ciberseguraca-tranformacoes-tecnologia",destination:"/blog/ia-ciberseguranca-transformacoes-tecnologia",permanent:true},
      {source:"/feed.xml",destination:"/blog/rss.xml",permanent:true},
      {source:"/work/karla-design",destination:"/work",permanent:true}
    ];
  },
  async headers() {
    return [{source:"/:path*",headers:[
      {key:"X-Content-Type-Options",value:"nosniff"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
    ]}];
  }
};

export default nextConfig;
