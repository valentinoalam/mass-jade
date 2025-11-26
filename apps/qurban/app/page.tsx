// import { 
//   Card, 
//   CardContent, 
//   CardHeader, 
//   // CardFooter 
// } from "@repo/ui/components/ui/card";
// import { 
//   Facebook, 
//   Instagram, 
//   Youtube, 
// } from "lucide-react";
// import Logo from '@/components/layout/logo';
// import FloatingSocialMedia from "@/components/layout/floating-socmed";

// Other features array
// const otherFeatures = [
//   {
//     name: "Blog",
//     icon: <Facebook className="text-3xl mb-2" />,
//     bgColor: "bg-green-500",
//     text: "Like & Follow",
//     tooltip: "Facebook",
//     url: "#"
//   },
//   {
//     name: "Tausiah",
//     icon: <Youtube className="text-3xl mb-2" />,
//     bgColor: "bg-red-600",
//     text: "Subscribe",
//     tooltip: "Tausiyah",
//     url: "#"
//   },
//   {
//     name: "Instagram",
//     icon: <Instagram className="text-3xl mb-2" />,
//     bgColor: "bg-linear-to-r from-purple-500 to-pink-500",
//     text: "Follow Us",
//     tooltip: "Instagram",
//     url: "#"
//   },
// ];

// Featured content links with background images
// const featuredLinks = [
//   {
//     name: "Itikaf",
//     description: "Registrasi dan Absensi Itikaf",
//     backgroundImage: "/images/itikaf-bg.png",
//     url: "/itikaf"
//   },
//   {
//     name: "Qurban",
//     description: "Informasi dan Pemesanan Qurban",
//     backgroundImage: "/images/qurban-bg.png",
//     url: "/qurban"
//   }
// ];



// export default function Home() {
//   return (
//     <main className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-4">
//       <Card className="max-w-md w-full bg-white rounded-xl shadow-lg overflow-x-hidden">
//         {/* Header */}
//         <CardHeader className="relative bg-green-600 p-6 text-center">
//           <div className="absolute inset-0 h-full opacity-20  bg-cover bg-[url(/images/cover.jpg)]"></div>
//           <Logo width={64} height={64} withName={false} />
//           <h2 className="text-2xl font-bold text-black">Assalamualaikum Warahmatullah</h2>
//           <p className="text-green-100 mt-1">Mari Eratkan Persaudaraan Dengan Keimanan di atas Keilmuan</p>
//         </CardHeader>
        
//         <CardContent className="p-6 space-y-5">
//           {/* Featured Links (Itikaf and Qurban) */}
//           <div className="mt-6 grid grid-cols-2 gap-4">
//             {featuredLinks.map((link, index) => (
//               <a 
//                 key={index} 
//                 href={link.url}
//                 className="group relative overflow-hidden rounded-lg h-32"
//               >
//                 <div 
//                   className="absolute inset-0 bg-cover bg-bottom transition-transform duration-300 group-hover:scale-110"
//                   style={{ backgroundImage: `url(${link.backgroundImage})` }}
//                 />
//                 <div className="absolute inset-0 bg-black opacity-50 group-hover:opacity-30 transition-all duration-300 shadow-md hover:shadow-lg"></div>
//                 <div className="relative z-10 h-full flex flex-col justify-end p-4">
//                   <h3 className="text-white font-bold text-lg">{link.name}</h3>
//                   <p className="text-white text-sm opacity-90">{link.description}</p>
//                 </div>
//               </a>
//             ))}
//           </div>
          
//         </CardContent>
        
//         {/* Newsletter Signup */}
//         {/* <CardFooter className="bg-gray-50 p-6 border-t flex-col"> */}
//           {/* Social Icons Grid */}
//           {/* <div className="grid grid-cols-3 gap-4">
//             {otherFeatures.map((link, index) => (
//               <a 
//                 key={index} 
//                 href={link.url} 
//                 className="relative group"
//                 aria-label={link.name}
//               >
//                 <div className={`${link.bgColor} text-white rounded-lg p-4 flex flex-col items-center justify-center h-24 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1`}>
//                   {link.icon}
//                   <span className="text-sm">{link.text}</span>
//                 </div>
//                 <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 bottom-full left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded py-1 px-2 mb-3 pointer-events-none">
//                   {link.tooltip}
//                 </span>
//               </a>
//             ))}
//           </div>
//         </CardFooter> */}
//       </Card>

//       {/* Floating Widget */}
//       {/* <FloatingSocialMedia /> */}
//     </main>
//   );
// }

import { Card, CardContent, CardHeader } from "@repo/ui/components/ui/card";
import { Clock, MapPin, Phone, Mail, Book, Calendar, Heart, Users } from "lucide-react";

const featuredLinks = [
  {
    name: "Itikaf",
    description: "Registrasi dan Absensi Itikaf",
    backgroundImage: "/images/itikaf-bg.png",
    url: "/itikaf"
  },
  {
    name: "Qurban",
    description: "Informasi dan Pemesanan Qurban",
    backgroundImage: "/images/qurban-bg.png",
    url: "/qurban"
  }
];

const prayerTimes = [
  { name: "Fajr", time: "04:45" },
  { name: "Dhuhr", time: "12:15" },
  { name: "Asr", time: "15:30" },
  { name: "Maghrib", time: "18:10" },
  { name: "Isha", time: "19:25" }
];

const services = [
  { icon: <Book className="w-6 h-6" />, title: "Kajian Rutin", desc: "Setiap Minggu" },
  { icon: <Calendar className="w-6 h-6" />, title: "Event Islami", desc: "Program Bulanan" },
  { icon: <Heart className="w-6 h-6" />, title: "Infaq & Sedekah", desc: "Berbagi Kebaikan" },
  { icon: <Users className="w-6 h-6" />, title: "Komunitas", desc: "Silaturahmi Umat" }
];

export default function MosqueLandingPage() {
  return (
    <main className="bg-linear-to-b from-green-50 to-gray-100 min-h-screen p-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Hero Section */}
        <Card className="overflow-hidden shadow-xl">
          <CardHeader className="relative bg-linear-to-r from-green-600 to-green-700 p-8 text-center">
            <div className="absolute inset-0 opacity-10 bg-cover bg-[url(/images/cover.jpg)]"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                <div className="text-green-600 text-3xl font-bold">🕌</div>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Masjid Al-Ikhlas
              </h1>
              <p className="text-green-100 text-lg">Assalamualaikum Warahmatullahi Wabarakatuh</p>
              <p className="text-green-50 mt-3 max-w-2xl mx-auto">
                Mari Eratkan Persaudaraan Dengan Keimanan di atas Keilmuan
              </p>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            {/* Prayer Times */}
            <div className="bg-linear-to-r from-green-500 to-green-600 rounded-lg p-6 mb-6 text-white">
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 mr-2" />
                <h3 className="text-xl font-bold">Jadwal Sholat Hari Ini</h3>
              </div>
              <div className="grid grid-cols-5 gap-2 text-center">
                {prayerTimes.map((prayer, index) => (
                  <div key={index} className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                    <div className="font-semibold text-sm">{prayer.name}</div>
                    <div className="text-lg font-bold mt-1">{prayer.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Programs */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Program Utama</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featuredLinks.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.url}
                    className="group relative overflow-hidden rounded-xl h-40 shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${link.backgroundImage})` }}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-black/30 group-hover:from-black/60 group-hover:to-black/20 transition-all duration-300"></div>
                    <div className="relative z-10 h-full flex flex-col justify-end p-5">
                      <h3 className="text-white font-bold text-2xl mb-1">{link.name}</h3>
                      <p className="text-white/90 text-sm">{link.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Services Grid */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Layanan & Kegiatan</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {services.map((service, index) => (
                  <div 
                    key={index}
                    className="bg-white border-2 border-green-100 rounded-lg p-4 text-center hover:border-green-500 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  >
                    <div className="text-green-600 mb-3 flex justify-center group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">{service.title}</h4>
                    <p className="text-xs text-gray-600">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Hubungi Kami</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Alamat</p>
                    <p className="text-sm text-gray-600">Jl. Masjid No. 123, Jakarta Selatan</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Telepon</p>
                    <p className="text-sm text-gray-600">+62 21 1234 5678</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-sm text-gray-600">info@masjidalikhlas.id</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-800">Jam Buka</p>
                    <p className="text-sm text-gray-600">24 Jam (Setiap Hari)</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-gray-600 text-sm pb-4">
          <p>© 2024 Masjid Al-Ikhlas. Mari bersama membangun umat yang berilmu dan beramal.</p>
        </div>
      </div>
    </main>
  );
}