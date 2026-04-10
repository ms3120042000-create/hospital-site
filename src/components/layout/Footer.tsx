import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 병원 정보 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">M</span>
              </div>
              <span className="text-white font-bold text-lg">메디케어</span>
            </div>
            <p className="text-sm leading-relaxed">
              환자 중심의 의료 서비스를 제공하는 메디케어입니다. 전문 의료진과
              함께 건강한 삶을 만들어가세요.
            </p>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h3 className="text-white font-semibold mb-4">바로가기</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  병원 소개
                </Link>
              </li>
              <li>
                <Link href="/departments" className="hover:text-white transition-colors">
                  진료과목
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-white transition-colors">
                  의료진 소개
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="hover:text-white transition-colors">
                  진료 예약
                </Link>
              </li>
              <li>
                <Link href="/notice" className="hover:text-white transition-colors">
                  공지사항
                </Link>
              </li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h3 className="text-white font-semibold mb-4">연락처</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>02-0000-0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>info@medicare.kr</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>서울특별시 강남구 테헤란로 123 메디케어빌딩</span>
              </li>
            </ul>
            <div className="mt-4 text-sm">
              <p>진료시간</p>
              <p className="text-gray-500">평일 09:00 ~ 18:00</p>
              <p className="text-gray-500">토요일 09:00 ~ 13:00</p>
              <p className="text-gray-500">일·공휴일 휴진</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-xs text-center text-gray-600">
          <p>© 2026 메디케어. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
