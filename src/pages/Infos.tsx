import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import {
  Building2,
  Target,
  Eye,
  Users,
  Mail,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

const infoItems: {
  icon: any;
  label: string;
  value: React.ReactNode;
  accent?: boolean;
}[] = [
  {
    icon: Building2,
    label: "اسم الشركة",
    value: "Sté Yassine Solaire",
    accent: true,
  },
  {
    icon: Target,
    label: "المهمة",
    value: "تقديم أفضل المنتجات بجودة عالية.",
  },
  {
    icon: Eye,
    label: "الرؤية",
    value: "أن نكون من الشركات الرائدة في التجارة الإلكترونية في المغرب.",
  },
  {
    icon: Users,
    label: "الفريق",
    value: "فريق متخصص ومتحمس لخدمة العملاء.",
  },
  {
  icon: MapPin,
  label: "الموقع",
  value: (
    <a
      href="https://www.google.com/maps?q=taourirt+morocco"
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#1a3c2e] font-bold hover:underline"
    >
      تاوريرت، المغرب
    </a>
  ),
}
];

export default function Infos() {
  return (
    <div className="min-h-screen bg-[#f7f5f0]" dir="rtl">

      {/* ── HERO ── */}
      <div className="bg-gradient-to-br from-[#1a3c2e] via-[#2d5a40] to-[#1a3c2e] text-white px-8 py-16">
        <div className="max-w-3xl mx-auto text-right">

          <div className="flex items-center justify-end gap-2 mb-4">
            <span className="text-[#7eca9c] text-sm font-semibold tracking-widest uppercase">
              تعرّف علينا
            </span>
            <Leaf className="h-5 w-5 text-[#7eca9c]" />
          </div>

          <h1 className="text-5xl font-extrabold tracking-tight mb-3 leading-tight">
            معلومات عامة عن الشركة
          </h1>
          <p className="text-[#a8c4b0] text-lg max-w-xl mr-0 ml-auto">
            نبذة عن هويتنا، رؤيتنا، وفريقنا الملتزم بخدمتكم على أعلى مستوى.
          </p>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="max-w-3xl mx-auto px-8 py-12 space-y-5">

        {infoItems.map(({ icon: Icon, label, value, accent }) => (
          <Card
            key={label}
            className="border-0 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white rounded-2xl"
          >
            <CardContent className="flex items-start gap-5 p-6">

              {/* Icon bubble */}
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#eef4ee] flex items-center justify-center">
                <Icon className="h-5 w-5 text-[#2d5a40]" />
              </div>

              <div className="flex-1 text-right">
                <p className="text-xs font-semibold text-[#7eca9c] uppercase tracking-widest mb-1">
                  {label}
                </p>
                {accent ? (
                  <p className="text-2xl font-extrabold text-[#1a3c2e]">
                    {value}
                  </p>
                ) : (
                  <p className="text-base text-[#374151] leading-relaxed">
                    {value}
                  </p>
                )}
              </div>

            </CardContent>
          </Card>
        ))}

        {/* ── CONTACT CARD ── */}
        <Card className="border-0 shadow-sm bg-[#1a3c2e] rounded-2xl text-white overflow-hidden">
          <CardContent className="flex items-center justify-between gap-4 p-6">

            <Button
              asChild
              className="bg-white text-[#1a3c2e] hover:bg-[#eef4ee] font-bold rounded-xl gap-2 flex-shrink-0"
            >
              <a href="mailto:info@yassinshop.com">
                <ArrowUpRight className="h-4 w-4" />
                مراسلتنا
              </a>
            </Button>

            <div className="text-right">
              <p className="text-xs font-semibold text-[#7eca9c] uppercase tracking-widest mb-1">
                اتصل بنا
              </p>
              <p className="text-lg font-bold tracking-wide" dir="ltr">
                ykoulalia@gmail.com
              </p>
            </div>

            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <Mail className="h-5 w-5 text-[#7eca9c]" />
            </div>

          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm bg-white rounded-2xl overflow-hidden">
       <CardContent className="p-6 space-y-4">

        <div className="text-right">
         <p className="text-xs font-semibold text-[#7eca9c] uppercase tracking-widest mb-1">
        موقعنا
         </p>
        <p className="text-lg font-bold text-[#1a3c2e]">
        تاوريرت، المغرب
      </p>
    </div>

    <div className="w-full h-[300px] rounded-xl overflow-hidden">
      <iframe
        src="https://www.google.com/maps?q=taourirt%20morocco&output=embed"
        className="w-full h-full border-0"
        loading="lazy"
      ></iframe>
    </div>

  </CardContent>
</Card>

        {/* ── FOOTER NOTE ── */}
        <div className="flex justify-center pt-4">
          <Badge
            variant="outline"
            className="border-[#2d5a40] text-[#2d5a40] text-xs px-4 py-1 rounded-full gap-1"
          >
            <Leaf className="h-3 w-3" />
            YassinShop © {new Date().getFullYear()}
          </Badge>
        </div>

      </div>
    </div>
  );
}