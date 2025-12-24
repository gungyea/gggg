import { Home, MessageCircleQuestion, Star, TrendingUp, User, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNewQuestion: () => void;
}

export function Sidebar({ activeTab, onTabChange, onNewQuestion }: SidebarProps) {
  const menuItems = [
    { id: 'all', label: '전체 질문', icon: Home },
    { id: 'my-questions', label: '내 질문', icon: MessageCircleQuestion },
    { id: 'popular', label: '인기 질문', icon: TrendingUp },
    { id: 'answered', label: '답변한 질문', icon: Star },
  ];

  return (
    <aside className="w-64 border-r bg-gray-50 p-4 space-y-4">
      <Button onClick={onNewQuestion} className="w-full gap-2">
        <Plus className="size-4" />
        새 질문하기
      </Button>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="size-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="pt-4 border-t">
        <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase">
          인기 태그
        </h3>
        <div className="flex flex-wrap gap-2 px-3">
          <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
            컴퓨터공학
          </Badge>
          <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
            1학년
          </Badge>
          <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
            동아리
          </Badge>
          <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
            취업
          </Badge>
          <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
            교수님
          </Badge>
        </div>
      </div>
    </aside>
  );
}
