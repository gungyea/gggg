import { useState } from 'react';
import { X, Tag, Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const AVAILABLE_TAGS = [
  // 전공
  '컴퓨터공학',
  '전자공학',
  '기계공학',
  '경영학',
  '영어영문학',
  '수학',
  '물리학',
  '화학',
  // 학년
  '1학년',
  '2학년',
  '3학년',
  '4학년',
  // 직책
  '학생회',
  '동아리장',
  'TA',
  '조교',
  // 기타
  '수강신청',
  '장학금',
  '취업',
  '대학원',
  '교환학생',
  '동아리',
  '교수님',
];

interface NewQuestionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (question: {
    title: string;
    content: string;
    tags: string[];
  }) => void;
}

export function NewQuestionModal({
  open,
  onClose,
  onSubmit,
}: NewQuestionModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');

  const handleSubmit = () => {
    if (title.trim() && content.trim() && selectedTags.length > 0) {
      onSubmit({ title, content, tags: selectedTags });
      setTitle('');
      setContent('');
      setSelectedTags([]);
      setCustomTag('');
      onClose();
    }
  };

  const handleAddTag = (tag: string) => {
    if (!selectedTags.includes(tag) && selectedTags.length < 5) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag) && selectedTags.length < 5) {
      setSelectedTags([...selectedTags, customTag]);
      setCustomTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>새 질문 작성</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">제목</label>
            <Input
              placeholder="질문의 제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">내용</label>
            <Textarea
              placeholder="질문 내용을 자세히 작성해주세요"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              태그 (최대 5개)
            </label>
            <p className="text-xs text-gray-500">
              태그를 선택하면 해당 태그를 가진 사용자에게 알림이 전송됩니다.
            </p>

            <div className="flex gap-2">
              <Select onValueChange={handleAddTag}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="태그 선택" />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABLE_TAGS.map((tag) => (
                    <SelectItem
                      key={tag}
                      value={tag}
                      disabled={selectedTags.includes(tag)}
                    >
                      {tag}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Input
                  placeholder="직접 입력"
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCustomTag();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleAddCustomTag}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
            </div>

            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="gap-1 pr-1 cursor-pointer"
                  >
                    <Tag className="size-3" />
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              취소
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!title.trim() || !content.trim() || selectedTags.length === 0}
            >
              질문 등록
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
