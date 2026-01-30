# React 專案開發規範

本文件定義專案中 React 程式碼的撰寫標準與最佳實踐，確保團隊代碼風格一致、可維護性高。

---

## 目錄

1. [專案結構](#專案結構)
2. [命名規範](#命名規範)
3. [Component 設計原則](#component-設計原則)
4. [Hooks 使用規範](#hooks-使用規範)
5. [State 管理](#state-管理)
6. [Props 規範](#props-規範)
7. [樣式管理](#樣式管理)
8. [效能優化](#效能優化)
9. [錯誤處理](#錯誤處理)
10. [測試規範](#測試規範)
11. [程式碼格式化](#程式碼格式化)

---

## 專案結構

```
src/
├── components/          # 共用元件
│   ├── ui/             # 基礎 UI 元件 (Button, Input, Modal...)
│   └── common/         # 業務共用元件
├── features/           # 功能模組 (依功能切分)
│   └── user/
│       ├── components/ # 該功能專屬元件
│       ├── hooks/      # 該功能專屬 hooks
│       ├── services/   # API 呼叫
│       ├── types/      # TypeScript 型別
│       └── index.ts    # 模組出口
├── hooks/              # 全域共用 hooks
├── services/           # 全域 API 服務
├── stores/             # 狀態管理 (Redux/Zustand)
├── utils/              # 工具函式
├── types/              # 全域型別定義
├── constants/          # 常數定義
└── assets/             # 靜態資源
```

---

## 命名規範

### 檔案命名

| 類型 | 命名方式 | 範例 |
|------|----------|------|
| Component | PascalCase | `UserProfile.tsx` |
| Hook | camelCase，use 開頭 | `useAuth.ts` |
| Utility | camelCase | `formatDate.ts` |
| Constant | camelCase 或 UPPER_SNAKE | `apiEndpoints.ts` |
| Type/Interface | PascalCase | `UserTypes.ts` |
| 樣式檔 | 與元件同名 | `UserProfile.module.css` |

### 變數與函式命名

```tsx
// ✅ Good
const isLoading = true;
const hasPermission = false;
const userList = [];
const handleSubmit = () => {};
const fetchUserData = async () => {};

// ❌ Bad
const loading = true;      // 布林值應用 is/has/can 開頭
const data = [];           // 命名太模糊
const click = () => {};    // 事件處理應用 handle 開頭
```

### Component 命名

```tsx
// ✅ Good - 清楚表達用途
function UserProfileCard() {}
function OrderHistoryList() {}
function PaymentFormModal() {}

// ❌ Bad - 命名模糊
function Card() {}
function List() {}
function Modal() {}
```

---

## Component 設計原則

### 使用 Function Component

統一使用 Function Component 搭配 Hooks，不使用 Class Component。

```tsx
// ✅ Good
function UserCard({ user }: UserCardProps) {
  return (
    <div className="user-card">
      <h2>{user.name}</h2>
    </div>
  );
}

// ❌ Bad - 不使用 Class Component
class UserCard extends React.Component {}
```

### 單一職責原則

每個 Component 只負責一件事，超過 200 行應考慮拆分。

```tsx
// ✅ Good - 職責分離
function UserPage() {
  return (
    <div>
      <UserHeader />
      <UserProfile />
      <UserActions />
    </div>
  );
}

// ❌ Bad - 一個元件做太多事
function UserPage() {
  return (
    <div>
      {/* 300+ 行的 header 邏輯 */}
      {/* 200+ 行的 profile 邏輯 */}
      {/* 150+ 行的 actions 邏輯 */}
    </div>
  );
}
```

### 元件匯出方式

使用 named export，避免 default export（方便重構與搜尋）。

```tsx
// ✅ Good
export function UserCard() {}
export function UserList() {}

// 使用時
import { UserCard, UserList } from './components';

// ❌ Bad
export default function UserCard() {}
```

### 避免巢狀定義元件

```tsx
// ✅ Good - 元件定義在外層
function ChildComponent({ item }: { item: Item }) {
  return <li>{item.name}</li>;
}

function ParentComponent({ items }: Props) {
  return (
    <ul>
      {items.map(item => (
        <ChildComponent key={item.id} item={item} />
      ))}
    </ul>
  );
}

// ❌ Bad - 巢狀定義導致每次 render 都重新建立
function ParentComponent({ items }: Props) {
  function ChildComponent({ item }: { item: Item }) {
    return <li>{item.name}</li>;
  }
  
  return (
    <ul>
      {items.map(item => (
        <ChildComponent key={item.id} item={item} />
      ))}
    </ul>
  );
}
```

---

## Hooks 使用規範

### Hooks 規則

1. 只在 Function Component 最頂層呼叫 Hooks
2. 不在條件式、迴圈、巢狀函式中呼叫 Hooks
3. 自訂 Hook 必須以 `use` 開頭

```tsx
// ✅ Good
function UserProfile({ userId }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);
  
  if (isLoading) return <Spinner />;
  return <div>{user?.name}</div>;
}

// ❌ Bad - 條件式中使用 Hook
function UserProfile({ userId }: Props) {
  if (userId) {
    const [user, setUser] = useState(null); // 錯誤！
  }
}
```

### 自訂 Hook 設計

將可重用邏輯抽取為自訂 Hook。

```tsx
// ✅ Good - 抽取為可重用的 Hook
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    
    setIsLoading(true);
    fetch(url, { signal: controller.signal })
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [url]);

  return { data, isLoading, error };
}

// 使用
function UserList() {
  const { data: users, isLoading, error } = useFetch<User[]>('/api/users');
  // ...
}
```

### useEffect 依賴陣列

明確列出所有依賴，避免遺漏或過度依賴。

```tsx
// ✅ Good
useEffect(() => {
  fetchData(userId, filter);
}, [userId, filter]);

// ❌ Bad - 遺漏依賴
useEffect(() => {
  fetchData(userId, filter);
}, [userId]); // filter 遺漏了

// ❌ Bad - 空依賴但使用了外部變數
useEffect(() => {
  fetchData(userId);
}, []); // userId 應該在依賴中
```

### useCallback 與 useMemo 使用時機

不要過度使用，只在以下情況使用：

```tsx
// ✅ Good - 傳給子元件的函式，避免不必要的 re-render
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// ✅ Good - 計算成本高的運算
const sortedList = useMemo(() => {
  return heavySort(items);
}, [items]);

// ❌ Bad - 過度使用，簡單運算不需要 memo
const displayName = useMemo(() => {
  return `${firstName} ${lastName}`;
}, [firstName, lastName]);
```

---

## State 管理

本專案使用 **Zustand** 管理 Client State，**React Query** 管理 Server State。

### 狀態分類原則

| 狀態類型 | 工具 | 範例 |
|----------|------|------|
| Server State | React Query | API 資料、列表、詳情 |
| Global Client State | Zustand | 使用者資訊、主題、側欄開關 |
| Local Client State | useState | 表單輸入、modal 開關 |
| 複雜表單 | React Hook Form | 多欄位驗證表單 |

**判斷原則：資料是否來自 Server？**
- 是 → React Query
- 否 → 看範圍決定用 useState 或 Zustand

---

### Zustand 使用規範

#### Store 檔案結構

```
src/
└── stores/
    ├── useAuthStore.ts      # 認證狀態
    ├── useUIStore.ts        # UI 狀態（sidebar、theme）
    └── useCartStore.ts      # 購物車狀態
```

#### Store 基本寫法

```tsx
// stores/useAuthStore.ts
import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  // Actions
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

#### 使用 Store

```tsx
// ✅ Good - 只取需要的值，避免不必要的 re-render
function UserGreeting() {
  const userName = useAuthStore((state) => state.user?.name);
  return <span>Hello, {userName}</span>;
}

function LogoutButton() {
  const logout = useAuthStore((state) => state.logout);
  return <button onClick={logout}>登出</button>;
}

// ❌ Bad - 取整個 store，任何變動都會 re-render
function UserGreeting() {
  const { user } = useAuthStore();
  return <span>Hello, {user?.name}</span>;
}
```

#### 複雜 Store 使用 Slice Pattern

```tsx
// stores/useStore.ts
import { create } from 'zustand';

// 定義 Slices
interface UISlice {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

interface CartSlice {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

// 合併 Store
export const useStore = create<UISlice & CartSlice>((set) => ({
  // UI Slice
  sidebarOpen: true,
  theme: 'light',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),

  // Cart Slice
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ 
    items: state.items.filter((item) => item.id !== id) 
  })),
  clearCart: () => set({ items: [] }),
}));
```

#### 持久化儲存

```tsx
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      language: 'zh-TW',
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'settings-storage', // localStorage key
      partialize: (state) => ({ theme: state.theme }), // 只持久化部分狀態
    }
  )
);
```

#### Zustand 最佳實踐

```tsx
// ✅ Good - Action 放在 store 內
const useCountStore = create<CountState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));

// ❌ Bad - 在元件內直接操作 state
function Counter() {
  const count = useCountStore((state) => state.count);
  // 不要這樣做！
  const increment = () => useCountStore.setState({ count: count + 1 });
}
```

---

### React Query 使用規範

#### 安裝與設定

```tsx
// main.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,      // 5 分鐘內視為新鮮
      gcTime: 1000 * 60 * 30,        // 快取保留 30 分鐘
      retry: 1,                       // 失敗重試 1 次
      refetchOnWindowFocus: false,   // 視窗聚焦不重新請求
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
```

#### Query Hook 檔案結構

```
src/
└── features/
    └── users/
        ├── api/
        │   └── userApi.ts       # API 函式
        ├── hooks/
        │   ├── useUsers.ts      # Query hooks
        │   └── useUserMutations.ts
        └── types/
            └── user.types.ts
```

#### 基本 Query 寫法

```tsx
// features/users/api/userApi.ts
import { api } from '@/lib/api';
import type { User, CreateUserDto } from '../types/user.types';

export const userApi = {
  getAll: (): Promise<User[]> => api.get('/users'),
  getById: (id: string): Promise<User> => api.get(`/users/${id}`),
  create: (data: CreateUserDto): Promise<User> => api.post('/users', data),
  update: (id: string, data: Partial<User>): Promise<User> => api.patch(`/users/${id}`, data),
  delete: (id: string): Promise<void> => api.delete(`/users/${id}`),
};

// features/users/hooks/useUsers.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi } from '../api/userApi';

// Query Keys 集中管理
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: UserFilters) => [...userKeys.lists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

// Query Hook
export function useUsers(filters?: UserFilters) {
  return useQuery({
    queryKey: userKeys.list(filters),
    queryFn: () => userApi.getAll(filters),
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userApi.getById(id),
    enabled: !!id, // id 存在才執行
  });
}
```

#### Mutation 寫法

```tsx
// features/users/hooks/useUserMutations.ts
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.create,
    onSuccess: () => {
      // 建立成功後，重新獲取列表
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) =>
      userApi.update(id, data),
    onSuccess: (_, { id }) => {
      // 更新成功後，重新獲取該筆資料
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
  });
}
```

#### 在元件中使用

```tsx
// ✅ Good - 完整處理各種狀態
function UserList() {
  const { data: users, isLoading, isError, error, refetch } = useUsers();
  const deleteUser = useDeleteUser();

  if (isLoading) return <Skeleton count={5} />;
  if (isError) return <ErrorMessage error={error} onRetry={refetch} />;
  if (!users?.length) return <EmptyState message="尚無使用者" />;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
          <button
            onClick={() => deleteUser.mutate(user.id)}
            disabled={deleteUser.isPending}
          >
            {deleteUser.isPending ? '刪除中...' : '刪除'}
          </button>
        </li>
      ))}
    </ul>
  );
}
```

#### 樂觀更新 (Optimistic Update)

```tsx
export function useToggleTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: todoApi.toggle,
    // 樂觀更新：立即更新 UI
    onMutate: async (todoId) => {
      // 取消正在進行的 refetch
      await queryClient.cancelQueries({ queryKey: todoKeys.lists() });

      // 保存之前的狀態
      const previousTodos = queryClient.getQueryData(todoKeys.lists());

      // 樂觀更新
      queryClient.setQueryData(todoKeys.lists(), (old: Todo[]) =>
        old.map((todo) =>
          todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
        )
      );

      return { previousTodos };
    },
    // 失敗時回滾
    onError: (err, todoId, context) => {
      queryClient.setQueryData(todoKeys.lists(), context?.previousTodos);
    },
    // 結束後重新獲取確保同步
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
    },
  });
}
```

#### React Query 最佳實踐

```tsx
// ✅ Good - Query Key 使用陣列，方便 invalidate
queryKey: ['users', 'list', { status: 'active' }]

// ❌ Bad - 字串不好管理
queryKey: 'users-list-active'

// ✅ Good - 條件查詢用 enabled
const { data } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId),
  enabled: !!userId,
});

// ❌ Bad - 在 queryFn 內判斷
const { data } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => userId ? fetchUser(userId) : null,
});

// ✅ Good - select 轉換資料
const { data: userNames } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  select: (users) => users.map((u) => u.name),
});
```

---

### 什麼時候用什麼？

```tsx
// ✅ Server State → React Query
function UserProfile({ userId }: Props) {
  const { data: user } = useUser(userId);  // API 資料用 React Query
  return <div>{user?.name}</div>;
}

// ✅ Global Client State → Zustand
function Sidebar() {
  const isOpen = useUIStore((state) => state.sidebarOpen);  // UI 狀態用 Zustand
  return <aside className={isOpen ? 'w-64' : 'w-0'}>...</aside>;
}

// ✅ Local Client State → useState
function SearchInput() {
  const [keyword, setKeyword] = useState('');  // 局部狀態用 useState
  return <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />;
}

// ✅ 組合使用
function Dashboard() {
  const user = useAuthStore((state) => state.user);           // Zustand: 當前用戶
  const { data: orders } = useOrders(user?.id);               // React Query: 用戶訂單
  const [filter, setFilter] = useState<OrderFilter>('all');   // useState: 篩選條件

  const filteredOrders = useMemo(
    () => orders?.filter((o) => filter === 'all' || o.status === filter),
    [orders, filter]
  );

  return (/* ... */);
}
```

---

## Props 規範

### TypeScript 型別定義

所有 Props 必須定義 TypeScript 型別。

```tsx
// ✅ Good
interface UserCardProps {
  user: User;
  onEdit: (id: string) => void;
  isEditable?: boolean;  // 可選 props 加 ?
}

function UserCard({ user, onEdit, isEditable = false }: UserCardProps) {
  return (/* ... */);
}

// ❌ Bad - 沒有型別定義
function UserCard({ user, onEdit, isEditable }) {
  return (/* ... */);
}
```

### Props 解構與預設值

```tsx
// ✅ Good - 在參數中解構並設定預設值
function Button({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// ❌ Bad - 在函式內部解構
function Button(props: ButtonProps) {
  const { children, variant, size, disabled, onClick } = props;
  // ...
}
```

### Children Props

```tsx
// ✅ Good - 使用 ReactNode 型別
interface CardProps {
  children: React.ReactNode;
  title?: string;
}

function Card({ children, title }: CardProps) {
  return (
    <div className="card">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}
```

---

## 樣式管理（Tailwind CSS）

本專案使用 Tailwind CSS 作為樣式解決方案。

### Class 排序規範

使用一致的 class 排序順序，建議安裝 `prettier-plugin-tailwindcss` 自動排序：

```tsx
// ✅ Good - 按照 Tailwind 官方建議順序
// 佈局 → 定位 → 尺寸 → 間距 → 外觀 → 文字 → 互動
<div className="flex items-center justify-between w-full p-4 bg-white rounded-lg text-gray-700 hover:bg-gray-50">

// ❌ Bad - 順序混亂
<div className="hover:bg-gray-50 p-4 flex text-gray-700 w-full bg-white rounded-lg items-center justify-between">
```

### 條件樣式處理

使用 `clsx` 或 `tailwind-merge` 處理條件樣式：

```tsx
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// 簡單條件用 clsx
function Button({ variant, disabled }: Props) {
  return (
    <button
      className={clsx(
        'px-4 py-2 rounded-lg font-medium transition-colors',
        variant === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700',
        variant === 'secondary' && 'bg-gray-200 text-gray-800 hover:bg-gray-300',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {children}
    </button>
  );
}

// 需要覆蓋 class 時用 twMerge
function Card({ className, children }: Props) {
  return (
    <div className={twMerge('p-4 bg-white rounded-lg', className)}>
      {children}
    </div>
  );
}
```

### 抽取重複樣式

當同樣的 class 組合重複 3 次以上，考慮抽取：

```tsx
// ✅ Good - 方法 1：抽取為變數
const inputBaseClass = 'w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent';

function Input({ error, ...props }: Props) {
  return (
    <input
      className={clsx(inputBaseClass, error && 'border-red-500')}
      {...props}
    />
  );
}

// ✅ Good - 方法 2：建立元件
function Input({ error, className, ...props }: InputProps) {
  return (
    <input
      className={twMerge(
        'w-full px-3 py-2 border border-gray-300 rounded-lg',
        'focus:ring-2 focus:ring-blue-500 focus:border-transparent',
        error && 'border-red-500',
        className
      )}
      {...props}
    />
  );
}

// ❌ Bad - 到處複製貼上長串 class
<input className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
<input className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
<input className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
```

### 使用 @apply 的時機

只在全域基礎樣式使用 `@apply`，元件樣式優先用 className：

```css
/* globals.css */
@layer base {
  body {
    @apply bg-gray-50 text-gray-900;
  }
}

@layer components {
  /* 只有真正全域共用的才放這裡 */
  .btn-primary {
    @apply px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700;
  }
}
```

### 響應式設計

使用 mobile-first 原則：

```tsx
// ✅ Good - Mobile first
<div className="flex flex-col md:flex-row lg:gap-8">
  <aside className="w-full md:w-64 lg:w-80">
  <main className="flex-1">
</div>

// ❌ Bad - Desktop first 再用 sm: 覆蓋
<div className="flex flex-row sm:flex-col">
```

---

## 效能優化

### 避免不必要的 Re-render

```tsx
// ✅ Good - 使用 React.memo 避免不必要的 re-render
const ExpensiveList = React.memo(function ExpensiveList({ items }: Props) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
});

// ✅ Good - 提取靜態部分
function ParentComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>{count}</button>
      <StaticContent /> {/* 不受 count 影響 */}
    </div>
  );
}
```

### Key 的正確使用

```tsx
// ✅ Good - 使用穩定且唯一的 key
{users.map(user => (
  <UserCard key={user.id} user={user} />
))}

// ❌ Bad - 使用 index 作為 key（列表會變動時）
{users.map((user, index) => (
  <UserCard key={index} user={user} />
))}

// ❌ Bad - 使用隨機值
{users.map(user => (
  <UserCard key={Math.random()} user={user} />
))}
```

### 懶加載與代碼分割

```tsx
// ✅ Good - 路由層級的懶加載
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}
```

### 圖片優化

```tsx
// ✅ Good - 使用 lazy loading
<img src={imageUrl} alt={description} loading="lazy" />

// ✅ Good - 指定尺寸避免 layout shift
<img src={imageUrl} alt={description} width={300} height={200} />
```

---

## 錯誤處理

### Error Boundary

```tsx
// ErrorBoundary.tsx
import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught:', error, errorInfo);
    // 可以發送到錯誤追蹤服務
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>發生錯誤，請重新整理頁面</div>;
    }
    return this.props.children;
  }
}

// 使用
<ErrorBoundary fallback={<ErrorPage />}>
  <App />
</ErrorBoundary>
```

### API 錯誤處理

```tsx
// ✅ Good - 完整的錯誤處理
function UserProfile({ userId }: Props) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  });

  if (isLoading) return <Skeleton />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  if (!data) return <EmptyState />;

  return <ProfileCard user={data} />;
}
```

---

## 測試規範

### 測試檔案位置與命名

```
src/
├── components/
│   ├── UserCard.tsx
│   └── UserCard.test.tsx    # 與元件同層
└── __tests__/               # 或集中管理
    └── UserCard.test.tsx
```

### 測試原則

```tsx
// ✅ Good - 測試行為而非實作細節
import { render, screen, fireEvent } from '@testing-library/react';

describe('Counter', () => {
  it('should increment count when button is clicked', () => {
    render(<Counter />);
    
    const button = screen.getByRole('button', { name: /increment/i });
    fireEvent.click(button);
    
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });
});

// ❌ Bad - 測試實作細節
it('should call setCount with 1', () => {
  const setCount = jest.fn();
  jest.spyOn(React, 'useState').mockReturnValue([0, setCount]);
  // ...這種測試很脆弱
});
```

### 測試覆蓋率目標

- 共用元件：80% 以上
- 工具函式：90% 以上
- 業務邏輯：70% 以上

---

## 程式碼格式化

### 必要工具

- **ESLint** - 程式碼品質檢查
- **Prettier** - 程式碼格式化
- **TypeScript** - 型別檢查

### ESLint 設定建議

```json
{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ],
  "rules": {
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }]
  }
}
```

### Prettier 設定建議

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "avoid"
}
```

### Git Hooks（使用 husky + lint-staged）

```json
// package.json
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"]
  }
}
```

---

## 附錄：Checklist

### Code Review Checklist

- [ ] 遵循命名規範
- [ ] Component 職責單一，不超過 200 行
- [ ] Props 有完整的 TypeScript 型別定義
- [ ] Hooks 使用正確，依賴陣列完整
- [ ] 沒有不必要的 state
- [ ] 避免 prop drilling
- [ ] 適當使用 memo/useCallback/useMemo
- [ ] 有適當的錯誤處理
- [ ] 沒有 console.log 殘留
- [ ] 有相應的測試

### 新元件 Checklist

- [ ] 建立 TypeScript 型別檔
- [ ] 撰寫基本單元測試
- [ ] 考慮載入/錯誤/空狀態
- [ ] 考慮無障礙 (a11y)
- [ ] 撰寫 JSDoc 註解（公用元件）

---

*最後更新：2025 年 1 月*
*版本：1.0.0*
