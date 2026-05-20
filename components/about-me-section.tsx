import { Card, CardContent } from "@/components/ui/card"

export function AboutMeSection() {
  return (
    <section id="about-me" className="py-20 px-4 md:px-6 bg-slate-50/50">
      <div className="container mx-auto max-w-5xl">
        <Card className="bg-white/80 backdrop-blur-sm border-none shadow-xl overflow-hidden rounded-2xl">
          <CardContent className="p-8 md:p-12">
            
            {/* Grid Layout: ဖုန်းမှာဆို တစ်တန်းစီ၊ ကွန်ပျူတာမှာဆို ဘေးတိုက် ၂ ကော်လံ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              
              {/* ဘယ်ဘက်: ပန်းချီ၀ါသနာရှင် ဓာတ်ပုံအပိုင်း */}
              <div className="relative flex justify-center">
                {/* ဓာတ်ပုံနောက်က အရောင်ခံ Background အလှပြား */}
                <div className="absolute inset-0 bg-blue-100/60 rounded-2xl transform translate-x-4 translate-y-4 z-0"></div>
                
                <img 
                  src="https://i.ibb.co/99FtqQ3J/IMG-20181231-214900-1.jpg" // သမီးလေးပုံ URL ရရင် ဒီနေရာမှာ လဲပေးပါဗျာ
                  alt="Ei Pyae Hmue Khin" 
                  className="w-full max-w-[320px] h-[400px] object-cover rounded-2xl z-10 shadow-md transform transition duration-500 hover:scale-[1.02]"
                />
              </div>

              {/* ညာဘက်: စာသားမိတ်ဆက်အပိုင်း */}
              <div className="space-y-6 z-10">
                <div>
                  <h2 className="text-3xl font-bold text-slate-800 tracking-wide">ပန်းချီ၀ါသနာရှင် အကြောင်း</h2>
                  <div className="h-1 w-16 bg-blue-500 rounded-full mt-2"></div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-slate-700">အိပြည့်မှူးခင် (Ei Pyae Hmue Khin)</h3>
                  <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">ကျောင်းသူ / အနုပညာဝါသနာရှင်</p>
                </div>
                
                <div className="space-y-4 text-slate-600 leading-relaxed text-justify">
                  <p>
                    မင်္ဂလာပါရှင်။ သမီးကတော့ အခုလက်ရှိ Grade-7 မှာ ပညာသင်ကြားနေတဲ့ အိပြည့်မှူးခင် ဖြစ်ပါတယ်ရှင်။ 
                    သမီးက ငယ်ငယ်ကတည်းက ရောင်စုံခဲတံတွေ၊ အရောင်တွေနဲ့ ကစားရတာကို အရမ်းဝါသနာပါခဲ့ပါတယ်။ 
                    ပတ်ဝန်းကျင်က သဘာ၀အလှတရားတွေ၊ ၁၂လရာသီပွဲတော်တွေအကြောင်း သမီးရဲ့ စိတ်ကူးပုံဖော်မှုတွေကို ပန်းချီကားချပ်တွေပေါ်မှာ 
                    အသက်သွင်းရတာကို ပျော်ရွှင်ရုံတင်မကဘဲ စာလုံးအလှရေးရတာ (Calligraphy) ကိုလည်း စိတ်ဝင်တစား လေ့လာနေပါတယ်ရှင်။
                  </p>
                  <p>
                    ဒီ Online Gallery လေးကတော့ သမီးရဲ့ စိတ်ကူးအိပ်မက်တွေ၊ ကြိုးစားအားထုတ်မှုတွေကို 
                    စုစည်းပြသထားတဲ့ နေရာလေးတစ်ခု ဖြစ်ပါတယ်။ လာရောက်ကြည့်ရှု အားပေးကြတဲ့အတွက် 
                    တစ်ယောက်ချင်းစီကို အထူးပဲ ကျေးဇူးတင်ရှိပါတယ်ရှင်။
                  </p>
                </div>

                {/* ဝါသနာပါတဲ့ Tags လေးတွေ */}
                <div className="flex flex-wrap gap-2.5 pt-4">
                  <span className="bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-200 transition-colors duration-200">
                    🎨 ရေဆေး (Watercolor)
                  </span>
                  <span className="bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-200 transition-colors duration-200">
                    ✏️ ခဲပန်းချီ (Sketching)
                  </span>
                  <span className="bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-200 transition-colors duration-200">
                    ✒️ စာလုံးအလှ (Calligraphy)
                  </span>
                </div>
              </div>

            </div>

          </CardContent>
        </Card>
      </div>
    </section>
  )
}