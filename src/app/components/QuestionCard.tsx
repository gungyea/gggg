import { MessageCircle, ThumbsUp, Check, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export interface Question {
  id: string;
  title: string;
  content: string;
  tags: string[];
  authorName: string;
  createdAt: Date;
  likes: number;
  answerCount: number;
  isAnswered: boolean;
  viewCount: number;
}

interface QuestionCardProps {
  question: Question;
  onClick: () => void;
}

export function QuestionCard({ question, onClick }: QuestionCardProps) {
  return (
    <Card
      className="p-4 hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-transparent hover:border-l-blue-500"
      onClick={onClick}
    >
      <div className="flex gap-4">
        <div className="flex flex-col items-center gap-2 text-gray-500 min-w-[60px]">
          <div className="flex items-center gap-1">
            <ThumbsUp className="size-4" />
            <span className="text-sm">{question.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="size-4" />
            <span className="text-sm">{question.answerCount}</span>
          </div>
          {question.isAnswered && (
            <div className="flex items-center gap-1 text-green-600">
              <Check className="size-4" />
              <span className="text-xs">채택</span>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <h3 className="font-semibold text-gray-900 hover:text-blue-600">
            {question.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">{question.content}</p>

          <div className="flex items-center gap-2 flex-wrap">
            {question.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {formatDate(question.createdAt)}
            </span>
            <span>작성자: {question.authorName}</span>
            <span>조회 {question.viewCount}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

function formatDate(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return '방금 전';
  if (diffMins < 60) return `${diffMins}분 전`;
  if (diffHours < 24) return `${diffHours}시간 전`;
  if (diffDays < 7) return `${diffDays}일 전`;
  return date.toLocaleDateString('ko-KR');
}
