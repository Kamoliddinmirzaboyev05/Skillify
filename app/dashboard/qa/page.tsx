"use client";

import { useState } from "react";
import { Send, Search, Filter, Clock, CheckCircle } from "lucide-react";

export default function QAPage() {
  const [selectedQuestion, setSelectedQuestion] = useState(1);

  const questions = [
    { 
      id: 1, 
      student: "Aziz Karimov", 
      course: "React.js - Amaliy Kurs",
      subject: "useState hook haqida savol",
      preview: "useState qanday ishlaydi va qachon ishlatiladi?",
      time: "5 daqiqa oldin",
      unread: true
    },
    { 
      id: 2, 
      student: "Malika Tosheva", 
      course: "Node.js Backend",
      subject: "Express.js routing",
      preview: "Express.js da routing qanday qilib ishlaydi?",
      time: "1 soat oldin",
      unread: true
    },
    { 
      id: 3, 
      student: "Sardor Aliyev", 
      course: "JavaScript - Boshlang'ich",
      subject: "Array metodlari",
      preview: "map va forEach orasidagi farq nima?",
      time: "3 soat oldin",
      unread: false
    },
  ];

  const currentQuestion = questions.find(q => q.id === selectedQuestion);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Q&A / Chat Markazi</h1>
        <p className="text-gray-600">Talabalar bilan muloqot qiling va savollariga javob bering</p>
      </div>

      {/* Two Panel Layout */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 h-[calc(100vh-250px)]">
          {/* Left Panel - Questions List */}
          <div className="lg:col-span-1 border-r border-gray-200 flex flex-col">
            {/* Search */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Savollarni qidirish..."
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Questions List */}
            <div className="flex-1 overflow-y-auto">
              {questions.map((question) => (
                <div
                  key={question.id}
                  onClick={() => setSelectedQuestion(question.id)}
                  className={`p-4 border-b border-gray-200 cursor-pointer transition-colors ${
                    selectedQuestion === question.id
                      ? "bg-blue-50 border-l-4 border-l-blue-600"
                      : question.unread
                      ? "bg-blue-50/30 hover:bg-gray-50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`font-semibold text-sm ${question.unread ? "text-gray-900" : "text-gray-700"}`}>
                      {question.student}
                    </h3>
                    {question.unread && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{question.course}</p>
                  <p className={`text-sm mb-2 ${question.unread ? "font-medium text-gray-900" : "text-gray-600"}`}>
                    {question.subject}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{question.preview}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{question.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel - Question Detail */}
          <div className="lg:col-span-2 flex flex-col">
            {currentQuestion ? (
              <>
                {/* Question Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 mb-1">{currentQuestion.subject}</h2>
                      <p className="text-sm text-gray-600">{currentQuestion.student} • {currentQuestion.course}</p>
                    </div>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                      <CheckCircle className="w-4 h-4" />
                      Yechildi
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">{currentQuestion.time}</p>
                </div>

                {/* Question Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-4">
                    {/* Student Question */}
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-semibold text-gray-600">
                          {currentQuestion.student.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-100 rounded-lg p-4">
                          <p className="text-gray-900">
                            {currentQuestion.preview} Men bu mavzuni tushunishda qiynalayapman. Iltimos, batafsil tushuntirib bera olasizmi?
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{currentQuestion.time}</p>
                      </div>
                    </div>

                    {/* Teacher Response (if exists) */}
                    <div className="flex gap-3 justify-end">
                      <div className="flex-1 max-w-2xl">
                        <div className="bg-blue-600 text-white rounded-lg p-4">
                          <p>
                            Albatta! useState React Hook bo'lib, funksional komponentlarda state boshqarish uchun ishlatiladi...
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 text-right">2 daqiqa oldin</p>
                      </div>
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-semibold text-white">O</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reply Input */}
                <div className="p-6 border-t border-gray-200">
                  <div className="flex gap-3">
                    <textarea
                      rows={3}
                      placeholder="Javobingizni yozing..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                    <button className="px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      <span className="font-medium">Yuborish</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                <p>Savolni tanlang</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
