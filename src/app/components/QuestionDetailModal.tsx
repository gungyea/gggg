import { useState } from 'react';
import { X, ThumbsUp, MessageCircle, Award, Send } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Card } from './ui/card';
import type { Question } from './QuestionCard';

export interface Answer {
  id: string;
  content: string;
  authorName: string;
  createdAt: Date;
  likes: number;
  isAccepted: boolean;
  tags: string[];
}

interface QuestionDetailModalProps {
  question: Question | null;
  answers: Answer[];
  open: boolean;
  onClose: () => void;
  onLikeQuestion: () => void;
  onLikeAnswer: (answerId: string) => void;
  onAcceptAnswer: (answerId: string) => void;
  onSubmitAnswer: (content: string) => void;
  currentUserTags?: string[];
}

export function QuestionDetailModal({
  question,
  answers,
  open,
  onClose,
  onLikeQuestion,
  onLikeAnswer,
  onAcceptAnswer,
  onSubmitAnswer,
  currentUserTags = [],
}: QuestionDetailModalProps) {
  const [answerContent, setAnswerContent] = useState('');

  if (!question) return null;

  const handleSubmit = () => {
    if (answerContent.trim()) {
      onSubmitAnswer(answerContent);
      setAnswerContent('');
    }
  };

  const hasMatchingTags = question.tags.some((tag) =>
    currentUserTags.includes(tag)
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{question.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {hasMatchingTags && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-2">
              <Award className="size-5 text-blue-600" />
              <span className="text-sm text-blue-800">
                이 질문은 회원님의 전문 분야와 일치합니다!
              </span>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {question.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <p className="text-gray-700 whitespace-pre-wrap">{question.content}</p>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>작성자: {question.authorName}</span>
              <span>
                {question.createdAt.toLocaleDateString('ko-KR')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onLikeQuestion}
                className="gap-2"
              >
                <ThumbsUp className="size-4" />
                좋아요 {question.likes}
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <MessageCircle className="size-4" />
                답변 {question.answerCount}
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold">
              답변 {answers.length}개
            </h3>

            {answers.map((answer) => (
              <Card
                key={answer.id}
                className={`p-4 ${
                  answer.isAccepted ? 'border-green-500 bg-green-50' : ''
                }`}
              >
                <div className="space-y-3">
                  {answer.isAccepted && (
                    <div className="flex items-center gap-2 text-green-700">
                      <Award className="size-5" />
                      <span className="font-semibold">채택된 답변</span>
                    </div>
                  )}

                  <p className="text-gray-700 whitespace-pre-wrap">
                    {answer.content}
                  </p>

                  <div className="flex items-center gap-2">
                    {answer.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{answer.authorName}</span>
                      <span>
                        {answer.createdAt.toLocaleDateString('ko-KR')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onLikeAnswer(answer.id)}
                        className="gap-2"
                      >
                        <ThumbsUp className="size-4" />
                        {answer.likes}
                      </Button>
                      {!answer.isAccepted && !answers.some((a) => a.isAccepted) && (
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => onAcceptAnswer(answer.id)}
                        >
                          채택하기
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t">
            <h3 className="font-semibold">답변 작성</h3>
            <Textarea
              placeholder="답변을 작성해주세요. 채택되거나 좋아요를 받으면 봉사 점수가 부여됩니다!"
              value={answerContent}
              onChange={(e) => setAnswerContent(e.target.value)}
              rows={4}
            />
            <Button onClick={handleSubmit} className="gap-2">
              <Send className="size-4" />
              답변 등록
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
