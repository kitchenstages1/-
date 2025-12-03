import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator, ShieldCheck, ShoppingBag, PenTool, HardHat, ClipboardCheck, Layout, FileText, Settings, Layers, UserCheck } from 'lucide-react';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: <Layout className="w-8 h-8 text-brand-green" />,
      title: "تصميم وتسعير في مكان واحد",
      desc: "بدون زيارة المعارض، صمم مطبخك واحصل على الأسعار وأنت في منزلك."
    },
    {
      icon: <FileText className="w-8 h-8 text-brand-yellow" />,
      title: "عروض أسعار واضحة",
      desc: "احصل على عروض أسعار تنافسية وشفافة من عدة معارض معتمدة."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-blue" />,
      title: "دعم فني وضمانات",
      desc: "دعم فني مستمر طوال فترة المشروع مع تقديم ضمانات موثوقة."
    },
    {
      icon: <ShoppingBag className="w-8 h-8 text-brand-brown" />,
      title: "شراء الأجهزة من المورد",
      desc: "أجهزة كهربائية من المورد الأساسي مباشرة مع ضمانات الوكيل."
    },
    {
      icon: <Layers className="w-8 h-8 text-primary-600" />,
      title: "تركيب الأسطح من المصنع",
      desc: "تركيب مباشر من المصنع بسعر أقل، احترافية عالية، وضمان شامل."
    },
    {
      icon: <ClipboardCheck className="w-8 h-8 text-green-600" />,
      title: "فحص فني طرف ثالث",
      desc: "فحص فني بعد التركيب من طرف ثالث للتأكد من مطابقة العقد والجودة."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-500 text-white py-24 px-4 text-center relative overflow-hidden">
        {/* Decorative dots based on logo */}
        <div className="absolute top-10 left-10 w-4 h-4 bg-brand-yellow rounded-full opacity-50"></div>
        <div className="absolute bottom-20 right-20 w-6 h-6 bg-brand-blue rounded-full opacity-50"></div>
        <div className="absolute top-1/2 left-20 w-3 h-3 bg-brand-brown rounded-full opacity-30"></div>

        <div className="container mx-auto max-w-4xl relative z-10">
          <h1 className="text-4xl md:text-7xl font-extrabold mb-8 leading-tight font-sans">
            تصميم وتسعير مطبخك<br/>في مكان واحد
          </h1>
          <p className="text-lg md:text-2xl text-primary-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            منصة "مراحل المطبخ" تختصر عليك الطريق. اختر التصميم، قارن الأسعار، واطلب الأجهزة والأسطح بضغطة زر.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/order" 
              className="inline-flex items-center justify-center bg-brand-yellow hover:bg-yellow-500 text-gray-900 font-bold py-4 px-10 rounded-full shadow-xl transition transform hover:scale-105"
            >
              ابدأ الآن - قدم طلبك
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Link>
             <Link 
              to="/appliances" 
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold py-4 px-10 rounded-full backdrop-blur-sm transition"
            >
              تصفح الأجهزة
              <ShoppingBag className="mr-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-brand-green font-bold text-sm tracking-wider uppercase">كيف نعمل؟</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">رحلة مطبخك في 3 خطوات</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 right-0 left-0 h-1 bg-gray-100 -z-10 transform -translate-y-1/2"></div>
            
            {/* Step 1 */}
            <div className="text-center relative">
              <div className="w-24 h-24 bg-white border-4 border-brand-green text-brand-green rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">قدم طلبك</h3>
              <p className="text-gray-600 max-w-xs mx-auto">ارفع مقاساتك أو اطلب فني، واختر المواد والأجهزة التي تناسبك.</p>
            </div>

            {/* Step 2 */}
            <div className="text-center relative">
              <div className="w-24 h-24 bg-white border-4 border-brand-yellow text-brand-yellow rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">قارن العروض</h3>
              <p className="text-gray-600 max-w-xs mx-auto">تصلك عروض أسعار وتصاميم من معارض معتمدة، قارن واختر الأنسب.</p>
            </div>

            {/* Step 3 */}
            <div className="text-center relative">
              <div className="w-24 h-24 bg-white border-4 border-brand-blue text-brand-blue rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">التنفيذ والضمان</h3>
              <p className="text-gray-600 max-w-xs mx-auto">تابع مراحل التنفيذ عبر المنصة مع ضمان كامل على العمل.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section (Why Choose Us) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">لماذا تختار منصة مراحل؟</h2>
            <div className="w-20 h-1 bg-brand-green mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col items-center text-center">
                <div className="mb-4 p-3 bg-gray-50 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16 px-4 text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6">جاهز لبدء تصميم مطبخ أحلامك؟</h2>
          <Link 
            to="/order" 
            className="inline-block bg-white text-brand-green font-bold py-4 px-12 rounded-xl shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1"
          >
            ابدأ رحلتك الآن
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;