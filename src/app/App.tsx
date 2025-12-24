import { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import {
  QuestionCard,
  type Question,
} from "./components/QuestionCard";
import {
  QuestionDetailModal,
  type Answer,
} from "./components/QuestionDetailModal";
import { NewQuestionModal } from "./components/NewQuestionModal";
import {
  ProfileModal,
  type UserProfile,
} from "./components/ProfileModal";
import { toast, Toaster } from "sonner";

// Mock data
const initialQuestions: Question[] = [
  {
    id: "1",
    title: "컴퓨터공학과 1학년 수강신청 꿀팁이 있을까요?",
    content:
      "이번에 1학년 되는데 수강신청을 처음 해봐서 막막합니다. 선배님들이 추천해주시는 강의나 교수님이 있나요? 그리고 수강신청 팁이 있다면 알려주세요!",
    tags: ["컴퓨터공학", "1학년", "수강신청"],
    authorName: "익명123",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    likes: 12,
    answerCount: 5,
    isAnswered: true,
    viewCount: 234,
  },
  {
    id: "2",
    title: "동아리 활동과 학점 관리 어떻게 병행하나요?",
    content:
      "동아리 활동을 열심히 하고 싶은데, 학점 관리도 소홀히 할 수 없어서 고민입니다. 선배님들은 어떻게 균형을 맞추셨나요?",
    tags: ["동아리", "2학년"],
    authorName: "익명456",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    likes: 8,
    answerCount: 3,
    isAnswered: false,
    viewCount: 156,
  },
  {
    id: "3",
    title: "TA 지원 절차와 혜택이 궁금합니다",
    content:
      "TA(Teaching Assistant)에 지원하고 싶은데 절차가 어떻게 되나요? 그리고 TA를 하면 어떤 혜택이 있는지 알고 싶습니다.",
    tags: ["TA", "3학년"],
    authorName: "익명789",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    likes: 15,
    answerCount: 7,
    isAnswered: true,
    viewCount: 312,
  },
  {
    id: "4",
    title: "취업 준비 언제부터 시작하는게 좋을까요?",
    content:
      "현재 2학년인데 취업 준비를 언제부터 본격적으로 시작해야 할지 모르겠습니다. 인턴십이나 공모전 같은 활동도 필요한가요?",
    tags: ["취업", "2학년"],
    authorName: "익명101",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
    likes: 20,
    answerCount: 9,
    isAnswered: false,
    viewCount: 478,
  },
];

const mockAnswers: Record<string, Answer[]> = {
  "1": [
    {
      id: "a1",
      content:
        "저는 컴공 4학년인데요, 1학년 때는 기초 과목 위주로 듣는게 좋아요. 특히 프로그래밍 기초는 꼭 잘 들으세요. 교수님은 김OO 교수님 추천드립니다!",
      authorName: "컴공선배",
      createdAt: new Date(Date.now() - 1000 * 60 * 20),
      likes: 8,
      isAccepted: true,
      tags: ["컴퓨터공학", "4학년"],
    },
    {
      id: "a2",
      content:
        "수강신청은 정시에 딱 맞춰서 들어가셔야 해요. 미리 시간표 짜두고 클릭 연습도 해보세요!",
      authorName: "익명멘토",
      createdAt: new Date(Date.now() - 1000 * 60 * 10),
      likes: 5,
      isAccepted: false,
      tags: ["2학년"],
    },
  ],
  "3": [
    {
      id: "a3",
      content:
        "TA는 보통 3학년부터 지원 가능하고, 교수님께 직접 메일로 문의하시면 됩니다. 학점 면제나 장학금 혜택이 있어요!",
      authorName: "TA경험자",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
      likes: 12,
      isAccepted: true,
      tags: ["TA", "4학년"],
    },
  ],
};

export default function App() {
  const [questions, setQuestions] =
    useState<Question[]>(initialQuestions);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuestion, setSelectedQuestion] =
    useState<Question | null>(null);
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [currentUser, setCurrentUser] = useState<
    UserProfile & { volunteerPoints: number }
  >({
    name: "홍길동",
    tags: ["컴퓨터공학", "3학년", "TA"],
    volunteerPoints: 150,
  });

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch =
      searchQuery === "" ||
      q.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      q.content
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      q.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchesTab =
      activeTab === "all" ||
      (activeTab === "popular" && q.likes > 10) ||
      (activeTab === "my-questions" &&
        q.authorName === currentUser.name) ||
      (activeTab === "answered" && q.isAnswered);

    return matchesSearch && matchesTab;
  });

  const handleNewQuestion = (newQuestion: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    const question: Question = {
      id: Date.now().toString(),
      ...newQuestion,
      authorName: currentUser.name,
      createdAt: new Date(),
      likes: 0,
      answerCount: 0,
      isAnswered: false,
      viewCount: 0,
    };

    setQuestions([question, ...questions]);
    toast.success("질문이 등록되었습니다!", {
      description:
        "태그가 일치하는 사용자들에게 알림이 전송됩니다.",
    });
  };

  const handleSubmitAnswer = (content: string) => {
    if (!selectedQuestion) return;

    const answer: Answer = {
      id: Date.now().toString(),
      content,
      authorName: currentUser.name,
      createdAt: new Date(),
      likes: 0,
      isAccepted: false,
      tags: currentUser.tags,
    };

    if (!mockAnswers[selectedQuestion.id]) {
      mockAnswers[selectedQuestion.id] = [];
    }
    mockAnswers[selectedQuestion.id].push(answer);

    setQuestions(
      questions.map((q) =>
        q.id === selectedQuestion.id
          ? { ...q, answerCount: q.answerCount + 1 }
          : q,
      ),
    );

    setSelectedQuestion({
      ...selectedQuestion,
      answerCount: selectedQuestion.answerCount + 1,
    });

    toast.success("답변이 등록되었습니다!");
  };

  const handleLikeQuestion = () => {
    if (!selectedQuestion) return;

    setQuestions(
      questions.map((q) =>
        q.id === selectedQuestion.id
          ? { ...q, likes: q.likes + 1 }
          : q,
      ),
    );

    setSelectedQuestion({
      ...selectedQuestion,
      likes: selectedQuestion.likes + 1,
    });

    toast.success("좋아요를 눌렀습니다!");
  };

  const handleLikeAnswer = (answerId: string) => {
    if (!selectedQuestion) return;

    const answers = mockAnswers[selectedQuestion.id] || [];
    const answer = answers.find((a) => a.id === answerId);
    if (answer) {
      answer.likes += 1;
      toast.success("답변에 좋아요를 눌렀습니다!");
    }
  };

  const handleAcceptAnswer = (answerId: string) => {
    if (!selectedQuestion) return;

    const answers = mockAnswers[selectedQuestion.id] || [];
    const answer = answers.find((a) => a.id === answerId);
    if (answer) {
      answer.isAccepted = true;

      setQuestions(
        questions.map((q) =>
          q.id === selectedQuestion.id
            ? { ...q, isAnswered: true }
            : q,
        ),
      );

      setSelectedQuestion({
        ...selectedQuestion,
        isAnswered: true,
      });

      toast.success("답변이 채택되었습니다!", {
        description: "답변 작성자에게 봉사 점수가 부여됩니다.",
      });
    }
  };

  const handleSaveProfile = (profile: UserProfile) => {
    setCurrentUser({
      ...profile,
      volunteerPoints: currentUser.volunteerPoints,
    });
    toast.success("프로필이 업데이트되었습니다!");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        currentUser={currentUser}
        onLogout={() => toast.info("로그아웃되었습니다.")}
        onProfileClick={() => setShowProfile(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onNewQuestion={() => setShowNewQuestion(true)}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  {activeTab === "all" && "전체 질문"}
                  {activeTab === "my-questions" && "내 질문"}
                  {activeTab === "popular" && "인기 질문"}
                  {activeTab === "answered" && "답변한 질문"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  총 {filteredQuestions.length}개의 질문
                </p>
              </div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  질문이 없습니다.
                </p>
              </div>
            ) : (
              filteredQuestions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  onClick={() => setSelectedQuestion(question)}
                />
              ))
            )}
          </div>
        </main>
      </div>

      <QuestionDetailModal
        question={selectedQuestion}
        answers={
          selectedQuestion
            ? mockAnswers[selectedQuestion.id] || []
            : []
        }
        open={!!selectedQuestion}
        onClose={() => setSelectedQuestion(null)}
        onLikeQuestion={handleLikeQuestion}
        onLikeAnswer={handleLikeAnswer}
        onAcceptAnswer={handleAcceptAnswer}
        onSubmitAnswer={handleSubmitAnswer}
        currentUserTags={currentUser.tags}
      />

      <NewQuestionModal
        open={showNewQuestion}
        onClose={() => setShowNewQuestion(false)}
        onSubmit={handleNewQuestion}
      />

      <ProfileModal
        open={showProfile}
        onClose={() => setShowProfile(false)}
        currentProfile={currentUser}
        onSave={handleSaveProfile}
      />

      <Toaster position="top-right" />
    </div>
  );
}