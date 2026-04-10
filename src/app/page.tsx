import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Clock,
  Heart,
  Shield,
  Star,
  ChevronRight,
  Phone,
  ArrowRight,
} from "lucide-react";

const departments = [
  { name: "내과", icon: "🫀", desc: "소화기·호흡기·순환기 전문" },
  { name: "정형외과", icon: "🦴", desc: "근골격계·척추·관절 전문" },
  { name: "피부과", icon: "✨", desc: "피부질환·미용 전문" },
  { name: "이비인후과", icon: "👂", desc: "귀·코·목 질환 전문" },
  { name: "안과", icon: "👁️", desc: "눈 질환·시력 교정 전문" },
  { name: "소아과", icon: "👶", desc: "소아·청소년 건강 전문" },
];

const features = [
  {
    icon: Calendar,
    title: "간편한 온라인 예약",
    desc: "24시간 언제든지 원하는 시간에 편리하게 예약하세요.",
  },
  {
    icon: Shield,
    title: "전문 의료진",
    desc: "각 분야 전문의가 정확한 진단과 치료를 제공합니다.",
  },
  {
    icon: Clock,
    title: "최소 대기시간",
    desc: "예약 시스템으로 불필요한 대기를 줄였습니다.",
  },
  {
    icon: Heart,
    title: "환자 중심 케어",
    desc: "환자의 편안함과 안전을 최우선으로 생각합니다.",
  },
];

const notices = [
  { title: "2026년 설 연휴 휴진 안내", date: "2026.01.20", isPinned: true },
  { title: "새로운 MRI 장비 도입 안내", date: "2026.01.15", isPinned: false },
  {
    title: "건강검진 패키지 특별 할인 이벤트",
    date: "2026.01.10",
    isPinned: false,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 히어로 섹션 */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-blue-500/30 text-blue-100 border-blue-400/40 hover:bg-blue-500/30">
              믿을 수 있는 의료 파트너
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              당신의 건강,
              <br />
              <span className="text-blue-200">메디케어가</span> 함께합니다
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
              전문 의료진과 체계적인 시스템으로 최고의 의료 서비스를
              제공합니다. 지금 바로 온라인으로 간편하게 예약하세요.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/reservation"
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-blue-700 hover:bg-blue-50 font-semibold")}
              >
                진료 예약하기
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/about"
                className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-white/40 text-white hover:bg-white/10")}
              >
                병원 소개 보기
              </Link>
            </div>
          </div>
        </div>

        {/* 통계 */}
        <div className="relative bg-blue-900/40 border-t border-blue-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: "20+", label: "전문 의료진" },
                { value: "15,000+", label: "연간 진료 환자" },
                { value: "6개", label: "진료 과목" },
                { value: "98%", label: "환자 만족도" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-blue-200 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 진료과목 섹션 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">진료과목</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              다양한 전문 진료과에서 체계적인 의료 서비스를 제공합니다.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {departments.map((dept) => (
              <Link key={dept.name} href="/departments">
                <Card className="hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer h-full">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl mb-3">{dept.icon}</div>
                    <div className="font-semibold text-gray-900 mb-1">
                      {dept.name}
                    </div>
                    <div className="text-xs text-gray-500">{dept.desc}</div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/departments" className={buttonVariants({ variant: "outline" })}>
              전체 진료과목 보기
              <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 특장점 섹션 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              메디케어를 선택하는 이유
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              환자 중심의 의료 서비스로 더 나은 경험을 제공합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 rounded-xl mb-4">
                  <feature.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 예약 CTA 섹션 */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                지금 바로 진료를 예약하세요
              </h2>
              <p className="text-blue-100">
                온라인 예약으로 대기 시간 없이 빠르게 진료받으세요.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/reservation"
                className={cn(buttonVariants({ size: "lg" }), "bg-white text-blue-700 hover:bg-blue-50 font-semibold")}
              >
                온라인 예약
              </Link>
              <a
                href="tel:02-0000-0000"
                className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-white/40 text-white hover:bg-white/10")}
              >
                <Phone className="mr-2 w-4 h-4" />
                전화 예약
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 공지사항 섹션 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">공지사항</h2>
            <Link
              href="/notice"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              전체보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {notices.map((notice) => (
              <Card
                key={notice.title}
                className="hover:shadow-sm transition-shadow cursor-pointer"
              >
                <CardContent className="px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {notice.isPinned && (
                      <Badge className="bg-red-50 text-red-600 border-red-100 text-xs shrink-0">
                        <Star className="w-3 h-3 mr-1" />
                        공지
                      </Badge>
                    )}
                    <span className="text-gray-800 text-sm font-medium">
                      {notice.title}
                    </span>
                  </div>
                  <span className="text-gray-400 text-xs shrink-0 ml-4">
                    {notice.date}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
