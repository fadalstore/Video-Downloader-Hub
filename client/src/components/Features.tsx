import { Zap, ShieldCheck, Download, Smartphone } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Dhakhso Badan",
      desc: "Soo dejiso fiidiyowyada ilbiriqsiyo gudahood iyadoo aan la sugin."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
      title: "Badbaado Leh",
      desc: "Xogtaada waa la ilaaliyaa, ma jiro wax diiwaan gelin ah oo loo baahan yahay."
    },
    {
      icon: <Download className="w-8 h-8 text-blue-500" />,
      title: "Biyo-Sumad La'aan",
      desc: "Ka hel fiidiyowyada tayada sare leh (HD) oo aan lahayn calaamadda TikTok."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-purple-500" />,
      title: "Qalab Kasta",
      desc: "Waxay ku shaqeysaa Mobile-ka, PC-ga iyo Tablet-ka si fudud."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 mb-12">
      {features.map((feature, idx) => (
        <div 
          key={idx}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors text-center md:text-left"
        >
          <div className="bg-white/10 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0">
            {feature.icon}
          </div>
          <h3 className="text-xl font-display font-bold text-white mb-2">{feature.title}</h3>
          <p className="text-blue-100/70 text-sm leading-relaxed">{feature.desc}</p>
        </div>
      ))}
    </div>
  );
}
