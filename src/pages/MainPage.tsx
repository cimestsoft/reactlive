import { Link } from "react-router-dom";
import { Code, Eye, Zap, BookOpen, Play } from "lucide-react";

export default function MainPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center rounded-md bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-100 mb-6">
              <Zap className="w-4 h-4 mr-1" />
              실시간 State 시각화
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              React를 <span className="text-indigo-600">보면서</span> 배우세요
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              코드를 작성하면서 실시간으로 state의 변화를 직접 눈으로 확인할 수
              있는 혁신적인 React 학습 플랫폼입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/learn"
                className="inline-flex items-center px-8 py-3 text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md shadow-sm transition-colors"
              >
                <Play className="w-5 h-5 mr-2" />
                무료로 시작하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              왜 ReactLive인가요?
            </h2>
            <p className="text-xl text-gray-600">
              기존 학습 방법과는 완전히 다른 경험을 제공합니다
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                실시간 State 시각화
              </h3>
              <p className="text-gray-600">
                useState, useEffect, useReducer 등의 상태 변화를 실시간으로
                시각적으로 확인하세요
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                인터랙티브 코딩
              </h3>
              <p className="text-gray-600">
                브라우저에서 직접 코드를 작성하고 즉시 결과를 확인할 수 있습니다
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                단계별 학습
              </h3>
              <p className="text-gray-600">
                기초부터 고급까지, 체계적으로 구성된 커리큘럼으로 학습하세요
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              어떻게 작동하나요?
            </h2>
            <p className="text-xl text-gray-600">
              3단계로 간단하게 React를 마스터하세요
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">코드 작성</h3>
              <p className="text-gray-600">
                내장된 에디터에서 React 컴포넌트를 작성합니다
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">State 관찰</h3>
              <p className="text-gray-600">
                실시간으로 state의 변화를 시각적으로 확인합니다
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">이해 완성</h3>
              <p className="text-gray-600">
                동작 원리를 완전히 이해하고 다음 단계로 진행합니다
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
