import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    phone: "",
    location: "",
    product: "",
    period: "",
    installDate: "",
    additionalRequest: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.contactName || !formData.phone) {
      toast.error("필수 항목을 모두 입력해주세요.");
      return;
    }
    toast.success("견적 요청이 접수되었습니다. 빠르게 연락드리겠습니다.");
    setFormData({
      companyName: "",
      contactName: "",
      phone: "",
      location: "",
      product: "",
      period: "",
      installDate: "",
      additionalRequest: "",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="container flex items-center justify-between h-16">
          <div className="text-xl font-light text-gray-900">명성냉동렌탈</div>
          <nav className="hidden md:flex gap-8">
            <a href="#operation" className="text-sm text-gray-600 hover:text-gray-900 transition">운영방식</a>
            <a href="#management" className="text-sm text-gray-600 hover:text-gray-900 transition">관리체계</a>
            <a href="#products" className="text-sm text-gray-600 hover:text-gray-900 transition">제품</a>
            <a href="#process" className="text-sm text-gray-600 hover:text-gray-900 transition">진행과정</a>
          </nav>
          <Button variant="outline" size="sm">
            <a href="#quote">견적 문의</a>
          </Button>
        </div>
      </header>

      {/* Section 1: Hero */}
      <section className="relative py-32 md:py-48 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-3 py-1 bg-gray-100 rounded-full">
                <span className="text-xs text-gray-600">프리미엄 냉동·냉장 솔루션</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-light leading-tight text-gray-900">
                공간의 가치를 더하는 신선함의 기술, 명성냉동렌탈
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                당신의 비즈니스에 최적화된 냉동·냉장 솔루션을 지금 바로 경험하세요.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-gray-900 hover:bg-gray-800">
                  <a href="#quote">자동 견적 시작</a>
                </Button>
                <Button size="lg" variant="outline">
                  전화 상담
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <span className="text-center">
                  <div className="text-6xl mb-4">❄️</div>
                  <p>프리미엄 냉동·냉장 설비</p>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Operation Philosophy */}
      <section id="operation" className="section-spacing bg-white">
        <div className="container max-w-3xl">
          <h2 className="section-title text-center">저희는 고객의 성공을 위해 이렇게 운영합니다</h2>
          <div className="space-y-6 text-center">
            <p className="section-subtitle">
              명성냉동렌탈은 고객의 비즈니스가 언제나 최상의 상태를 유지할 수 있도록, 신뢰를 바탕으로 한 투명하고 책임감 있는 운영을 원칙으로 합니다.
            </p>
            <p className="section-subtitle">
              검증된 제품과 체계적인 관리 시스템, 전문적인 서비스로 고객의 시간과 비용을 절약하고, 사업의 가치를 높이는 파트너가 되겠습니다.
            </p>
            <p className="section-subtitle font-medium">
              단순한 장비 렌탈을 넘어, 고객의 성공을 함께 설계하는 믿음직한 동반자. 명성냉동렌탈이 약속드립니다.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: One-Stop Management */}
      <section id="management" className="section-spacing bg-gray-50">
        <div className="container">
          <h2 className="section-title text-center">철저한 원스톱 관리체계로 안심하고 사용하세요</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-light text-gray-900">철저한 관리</h3>
              <p className="text-gray-600 leading-relaxed">
                정기 점검과 예방 관리로 장비의 성능을 최적의 상태로 유지합니다.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-light text-gray-900">신속한 대응</h3>
              <p className="text-gray-600 leading-relaxed">
                전문 엔지니어의 신속한 현장 대응으로 문제를 빠르게 해결합니다.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-light text-gray-900">완벽한 사후관리</h3>
              <p className="text-gray-600 leading-relaxed">
                렌탈 기간 내 체계적인 사후관리로 안심하고 사용하실 수 있도록 지원합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Products */}
      <section id="products" className="section-spacing bg-white">
        <div className="container">
          <h2 className="section-title text-center">비즈니스에 최적화된 냉동·냉장 솔루션</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "업소용 냉장고", desc: "대용량 식자재 보관에 최적화된 고효율 냉장고" },
              { name: "업소용 냉동고", desc: "신선도 유지를 위한 강력한 냉동 성능의 전문 냉동고" },
              { name: "쇼케이스 냉장고", desc: "상품의 가치를 높이는 프리미엄 디스플레이 쇼케이스" },
              { name: "테이블 냉장고", desc: "주방 공간 효율을 극대화하는 실용적인 테이블형 냉장고" },
              { name: "오픈 쇼케이스", desc: "고객 접근성을 높이는 개방형 진열 냉장고" },
              { name: "특수 냉동 설비", desc: "특정 산업 및 환경에 맞춘 맞춤형 냉동·냉장 설비" },
            ].map((product, idx) => (
              <div key={idx} className="group">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-6 overflow-hidden flex items-center justify-center">
                  <div className="text-gray-400 text-center">
                    <div className="text-5xl mb-2">❄️</div>
                  </div>
                </div>
                <h3 className="text-lg font-light text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{product.desc}</p>
                <a href="#quote" className="text-sm text-gray-900 font-medium hover:text-gray-600 transition">
                  자세히 보기 →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Partners */}
      <section className="section-spacing bg-gray-50">
        <div className="container">
          <h2 className="section-title text-center">명성냉동렌탈과 함께하는 성공 파트너들</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            다양한 산업 분야의 선도 기업들이 명성냉동렌탈의 기술력과 서비스를 신뢰하고 있습니다.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {["Partner 1", "Partner 2", "Partner 3", "Partner 4", "Partner 5", "Partner 6"].map((partner, idx) => (
              <div key={idx} className="text-gray-400 text-sm font-light px-6 py-3 border border-gray-200 rounded">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Process */}
      <section id="process" className="section-spacing bg-white">
        <div className="container">
          <h2 className="section-title text-center">명성냉동렌탈 렌탈 진행과정</h2>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
              {[
                { step: "01", name: "상담" },
                { step: "02", name: "견적" },
                { step: "03", name: "계약" },
                { step: "04", name: "설치" },
                { step: "05", name: "관리" },
                { step: "06", name: "회수" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center w-full md:w-auto">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-light mb-2">
                      {item.step}
                    </div>
                    <p className="text-sm text-gray-600 font-light">{item.name}</p>
                  </div>
                  {idx < 5 && (
                    <div className="hidden md:block flex-1 h-px bg-gray-200 mx-4" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-12 space-y-3 text-sm text-gray-600">
              <p>• <strong>상담:</strong> 필요한 장비와 조건 확인 후 맞춤형 솔루션 제안</p>
              <p>• <strong>견적:</strong> 상세 견적서 제공 및 조건 협의</p>
              <p>• <strong>계약:</strong> 렌탈 계약 체결 및 일정 조율</p>
              <p>• <strong>설치:</strong> 전문 기사 방문하여 안전하고 신속하게 설치 진행</p>
              <p>• <strong>관리:</strong> 정기 점검 및 문제 발생 시 신속한 유지보수</p>
              <p>• <strong>회수:</strong> 계약 기간 종료 후 장비 회수 및 정리</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Quote Form */}
      <section id="quote" className="section-spacing bg-gray-50">
        <div className="container max-w-2xl">
          <h2 className="section-title text-center">지금 바로 견적을 받아보세요</h2>
          <p className="text-center text-gray-600 mb-12">
            필요한 냉동·냉장 장비에 대한 견적을 빠르고 정확하게 받아보실 수 있습니다. 아래 양식을 작성해 주시면 신속하게 연락드리겠습니다.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg border border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  업체명(또는 행사명) <span className="text-red-500">*</span>
                </label>
                <Input
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="회사명을 입력해주세요"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  담당자 성함 <span className="text-red-500">*</span>
                </label>
                <Input
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  placeholder="담당자 이름을 입력해주세요"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="010-0000-0000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  설치지역
                </label>
                <Input
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="설치 지역을 입력해주세요"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  렌탈 희망 제품
                </label>
                <Select value={formData.product} onValueChange={(value) => handleSelectChange("product", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="제품을 선택해주세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commercial-fridge">업소용 냉장고</SelectItem>
                    <SelectItem value="commercial-freezer">업소용 냉동고</SelectItem>
                    <SelectItem value="showcase-fridge">쇼케이스 냉장고</SelectItem>
                    <SelectItem value="table-fridge">테이블 냉장고</SelectItem>
                    <SelectItem value="open-showcase">오픈 쇼케이스</SelectItem>
                    <SelectItem value="special-equipment">특수 냉동 설비</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  렌탈기간
                </label>
                <Select value={formData.period} onValueChange={(value) => handleSelectChange("period", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="기간을 선택해주세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1month">1개월</SelectItem>
                    <SelectItem value="3months">3개월</SelectItem>
                    <SelectItem value="6months">6개월</SelectItem>
                    <SelectItem value="12months">12개월</SelectItem>
                    <SelectItem value="other">기타</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-light text-gray-700 mb-2">
                설치희망날짜
              </label>
              <Input
                name="installDate"
                type="date"
                value={formData.installDate}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block text-sm font-light text-gray-700 mb-2">
                추가요청사항
              </label>
              <Textarea
                name="additionalRequest"
                value={formData.additionalRequest}
                onChange={handleInputChange}
                placeholder="추가 요청사항이 있으시면 입력해주세요"
                rows={4}
              />
            </div>

            <Button type="submit" size="lg" className="w-full bg-gray-900 hover:bg-gray-800">
              제출하기
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-light text-lg mb-4">명성냉동렌탈</h3>
              <p className="text-sm text-gray-400">
                프리미엄 냉동·냉장 설비 렌탈 서비스
              </p>
            </div>
            <div>
              <h4 className="font-light text-sm mb-4">서비스</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#products" className="hover:text-white transition">제품</a></li>
                <li><a href="#process" className="hover:text-white transition">진행과정</a></li>
                <li><a href="#quote" className="hover:text-white transition">견적문의</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-light text-sm mb-4">회사정보</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>서울특별시 강남구 언주로 123-45</li>
                <li>02-1234-5678</li>
                <li>info@myungsung-rental.kr</li>
              </ul>
            </div>
            <div>
              <h4 className="font-light text-sm mb-4">운영시간</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>평일 09:00 - 18:00</li>
                <li>토요일 10:00 - 14:00</li>
                <li>일요일 휴무</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 명성냉동렌탈. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
