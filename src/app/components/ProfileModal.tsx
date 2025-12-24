import { useState, useEffect } from 'react';
import { User, Tag, X, Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const MAJOR_TAGS = [
  '컴퓨터공학',
  '전자공학',
  '기계공학',
  '경영학',
  '영어영문학',
  '수학',
  '물리학',
  '화학',
  '생명과학',
  '건축학',
];

const GRADE_TAGS = ['1학년', '2학년', '3학년', '4학년', '대학원생'];

const ROLE_TAGS = ['학생회', '동아리장', 'TA', '조교', '멘토'];

export interface UserProfile {
  name: string;
  tags: string[];
}

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export function ProfileModal({
  open,
  onClose,
  currentProfile,
  onSave,
}: ProfileModalProps) {
  const [name, setName] = useState(currentProfile.name);
  const [selectedTags, setSelectedTags] = useState<string[]>(currentProfile.tags);
  const [customTag, setCustomTag] = useState('');

  useEffect(() => {
    setName(currentProfile.name);
    setSelectedTags(currentProfile.tags);
  }, [currentProfile]);

  const handleSubmit = () => {
    if (name.trim() && selectedTags.length > 0) {
      onSave({ name: name.trim(), tags: selectedTags });
      onClose();
    }
  };

  const handleAddTag = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag)) {
      setSelectedTags([...selectedTags, customTag]);
      setCustomTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>프로필 설정</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">이름</label>
            <Input
              placeholder="이름을 입력하세요"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium">전문 분야 태그</label>
            <p className="text-xs text-gray-500">
              태그를 설정하면 관련 질문이 등록될 때 알림을 받을 수 있습니다.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-600 mb-1 block">전공</label>
                <Select onValueChange={handleAddTag}>
                  <SelectTrigger>
                    <SelectValue placeholder="전공 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {MAJOR_TAGS.map((tag) => (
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
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">학년</label>
                <Select onValueChange={handleAddTag}>
                  <SelectTrigger>
                    <SelectValue placeholder="학년 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {GRADE_TAGS.map((tag) => (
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
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">직책/역할</label>
                <Select onValueChange={handleAddTag}>
                  <SelectTrigger>
                    <SelectValue placeholder="직책 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLE_TAGS.map((tag) => (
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
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">
                  커스텀 태그
                </label>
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
            </div>

            {selectedTags.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs text-gray-600">선택된 태그</label>
                <div className="flex flex-wrap gap-2">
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
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              취소
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!name.trim() || selectedTags.length === 0}
            >
              저장
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
