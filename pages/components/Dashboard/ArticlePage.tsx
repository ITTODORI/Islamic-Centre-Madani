import React, { useEffect, useMemo, useState } from 'react';

interface Article {
  id: string;
  title: string;
  author: string;
  releaseDate: string; // format ISO lokal: YYYY-MM-DDTHH:mm
  imageUrl: string;
  content: string;
}

interface ArticleFormState {
  title: string;
  author: string;
  releaseDate: string;
  imageUrl: string;
  content: string;
}

const emptyForm: ArticleFormState = {
  title: '',
  author: '',
  releaseDate: '',
  imageUrl: '',
  content: '',
};

const pad2 = (n: number) => String(n).padStart(2, '0');

const formatLocalDateTime = (date: Date): string =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`;

const getCurrentDateTimeLocal = (): string => formatLocalDateTime(new Date());

const parseLocalDateTime = (value: string): Date => {
  if (!value) return new Date();
  const [datePart, timePart = '08:00'] = value.split('T');
  const [y, m, d] = datePart.split('-').map(Number);
  const [hh, mm] = timePart.split(':').map(Number);
  if (!y || !m || !d) return new Date();
  return new Date(y, m - 1, d, Number.isNaN(hh) ? 8 : hh, Number.isNaN(mm) ? 0 : mm);
};

const formatReleaseDateTime = (value: string): string => {
  if (!value) return '-';
  const parsed = parseLocalDateTime(value);
  if (Number.isNaN(parsed.getTime())) return value;

  return `${pad2(parsed.getDate())}/${pad2(parsed.getMonth() + 1)}/${parsed.getFullYear()} ${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}`;
};

const isScheduledFuture = (value: string): boolean => {
  if (!value) return false;
  const parsed = parseLocalDateTime(value);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() > Date.now();
};

const DAY_HEADERS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const TIME_SLOTS = [
  '00:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
  '21:00', '22:00', '23:00',
];

const SearchIcon: React.FC = () => (
  <svg
    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9ca3af]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const ClockIcon: React.FC = () => (
  <svg
    className="h-3.5 w-3.5 shrink-0 text-[#9ca3af]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const ChevronIcon: React.FC<{ direction: 'left' | 'right' }> = ({ direction }) => (
  <svg
    className="h-3.5 w-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {direction === 'left' ? (
      <polyline points="15 18 9 12 15 6" />
    ) : (
      <polyline points="9 18 15 12 9 6" />
    )}
  </svg>
);

interface InlineDateTimePickerProps {
  value: string;
  onChange: (nextValue: string) => void;
}

const InlineDateTimePicker: React.FC<InlineDateTimePickerProps> = ({
  value,
  onChange,
}) => {
  const selectedDate = useMemo(() => parseLocalDateTime(value), [value]);
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
  );

  useEffect(() => {
    setViewMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
  }, [selectedDate]);

  const currentTimeStr = `${pad2(selectedDate.getHours())}:${pad2(selectedDate.getMinutes())}`;

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells: { date: Date; inMonth: boolean }[] = [];

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      cells.push({
        date: new Date(year, month - 1, daysInPrevMonth - i),
        inMonth: false,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({
        date: new Date(year, month, day),
        inMonth: true,
      });
    }

    const remaining = 42 - cells.length;
    for (let nextDay = 1; nextDay <= remaining; nextDay++) {
      cells.push({
        date: new Date(year, month + 1, nextDay),
        inMonth: false,
      });
    }

    return cells;
  }, [viewMonth]);

  const handleSelectDay = (dayDate: Date) => {
    const updated = new Date(
      dayDate.getFullYear(),
      dayDate.getMonth(),
      dayDate.getDate(),
      selectedDate.getHours(),
      selectedDate.getMinutes()
    );
    onChange(formatLocalDateTime(updated));
    setViewMonth(new Date(dayDate.getFullYear(), dayDate.getMonth(), 1));
  };

  const handleSelectTime = (timeStr: string) => {
    const [hh, mm] = timeStr.split(':').map(Number);
    const updated = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate(),
      Number.isNaN(hh) ? 0 : hh,
      Number.isNaN(mm) ? 0 : mm
    );
    onChange(formatLocalDateTime(updated));
  };

  const now = new Date();
  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const monthLabel = viewMonth.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="rounded-xl border border-[#e5e7eb] bg-white p-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        {/* Calendar Grid */}
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between px-0.5">
            <button
              type="button"
              onClick={() =>
                setViewMonth(
                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                )
              }
              aria-label="Bulan sebelumnya"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#e5e7eb] bg-white text-[#374151] transition hover:bg-[#f9fafb]"
            >
              <ChevronIcon direction="left" />
            </button>
            <span className="text-[12px] font-semibold text-[#111827]">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={() =>
                setViewMonth(
                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                )
              }
              aria-label="Bulan berikutnya"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#e5e7eb] bg-white text-[#374151] transition hover:bg-[#f9fafb]"
            >
              <ChevronIcon direction="right" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-[#9ca3af]">
            {DAY_HEADERS.map((h) => (
              <span key={h} className="py-1">
                {h}
              </span>
            ))}
          </div>

          <div className="mt-0.5 grid grid-cols-7 gap-1 text-center text-[12px] tabular-nums">
            {calendarCells.map(({ date: cellDate, inMonth }, idx) => {
              const isSelected = isSameDay(cellDate, selectedDate);
              const isToday = isSameDay(cellDate, now);

              return (
                <button
                  key={`${cellDate.toISOString()}-${idx}`}
                  type="button"
                  onClick={() => handleSelectDay(cellDate)}
                  className={`h-7 w-full rounded-md text-[12px] transition ${
                    isSelected
                      ? 'bg-[#18181b] font-medium text-white'
                      : isToday
                        ? 'bg-[#f3f4f6] font-semibold text-[#111827]'
                        : inMonth
                          ? 'text-[#111827] hover:bg-[#f3f4f6]'
                          : 'text-[#d1d5db] hover:bg-[#f9fafb]'
                  }`}
                >
                  {cellDate.getDate()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Column */}
        <div className="flex flex-col border-t border-[#eceef2] pt-2.5 sm:w-[122px] sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#374151]">
              <ClockIcon />
              Time
            </span>
            <button
              type="button"
              onClick={() => onChange(getCurrentDateTimeLocal())}
              className="text-[11px] font-medium text-[#6b7280] hover:text-[#111827]"
            >
              Now
            </button>
          </div>

          <input
            type="time"
            aria-label="Jam custom"
            value={currentTimeStr}
            onChange={(e) => handleSelectTime(e.target.value)}
            className="mb-2 h-7 w-full rounded-md border border-[#e5e7eb] bg-[#fcfcfd] px-2 text-[12px] text-[#111827] tabular-nums outline-none focus:border-[#9ca3af] focus:bg-white"
          />

          <div className="flex max-h-[154px] flex-col gap-1 overflow-y-auto pr-0.5">
            {TIME_SLOTS.map((slot) => {
              const active = currentTimeStr === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => handleSelectTime(slot)}
                  className={`rounded-md px-2 py-1 text-left text-[12px] tabular-nums transition ${
                    active
                      ? 'bg-[#18181b] font-medium text-white'
                      : 'text-[#374151] hover:bg-[#f3f4f6]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-[#eceef2] pt-2 text-[11px]">
        <span className="text-[#6b7280]">Terpilih:</span>
        <span className="font-medium text-[#111827] tabular-nums">
          {formatReleaseDateTime(value)}
        </span>
      </div>
    </div>
  );
};

const EyeIcon: React.FC = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const PencilIcon: React.FC = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const TrashIcon: React.FC = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
  </svg>
);

const ArticlePage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [searchQuery, setSearchQuery] = useState('');

  // Pop-up Create / Edit 
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ArticleFormState>(emptyForm);

  // Pop-up Read Detail
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({
      ...emptyForm,
      releaseDate: getCurrentDateTimeLocal(),
    });
    setIsFormModalOpen(true);
  };

  const openEditModal = (article: Article) => {
    setEditingId(article.id);
    setFormData({
      title: article.title,
      author: article.author,
      releaseDate: article.releaseDate,
      imageUrl: article.imageUrl,
      content: article.content,
    });
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setFormData((prev) => ({ ...prev, imageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.author.trim() || !formData.releaseDate) {
      return;
    }

    if (editingId) {
      setArticles((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...formData, id: editingId } : item
        )
      );
      if (selectedArticle?.id === editingId) {
        setSelectedArticle({ ...formData, id: editingId });
      }
    } else {
      const newArticle: Article = {
        ...formData,
        id: crypto.randomUUID(),
      };
      setArticles((prev) => [newArticle, ...prev]);
    }

    closeFormModal();
  };

  const handleDelete = (id: string) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
    if (selectedArticle?.id === id) {
      setSelectedArticle(null);
    }
  };

  return (
    <section
      aria-labelledby="article-page-title"
      className="space-y-5 bg-white text-[#111827]"
    >
      {/* Header + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] pb-5">
        <div className="flex items-center gap-3">
          <h1
            id="article-page-title"
            className="text-[28px] font-bold tracking-[-0.025em] text-[#111827]"
          >
            Article
          </h1>

          <div className="inline-flex rounded-lg border border-[#e5e7eb] bg-[#f9fafb] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                viewMode === 'list'
                  ? 'bg-white text-[#111827] shadow-2xs'
                  : 'text-[#6b7280] hover:text-[#111827]'
              }`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode('board')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                viewMode === 'board'
                  ? 'bg-white text-[#111827] shadow-2xs'
                  : 'text-[#6b7280] hover:text-[#111827]'
              }`}
            >
              Board
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-56 sm:flex-initial">
            <SearchIcon />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau author..."
              className="h-8 w-full rounded-lg border border-[#e5e7eb] bg-white pl-8 pr-3 text-[12px] text-[#111827] placeholder-[#9ca3af] outline-none focus:border-[#9ca3af]"
            />
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex h-8 items-center justify-center rounded-lg bg-[#18181b] px-3.5 text-[12px] font-medium text-white transition hover:bg-[#27272a]"
          >
            + New Article
          </button>
        </div>
      </div>

      {/* Group Pill */}
      <div className="flex items-center gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-md border border-[#e5e7eb] bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#374151]">
          <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[#9ca3af]" />
          ARTICLES
        </span>
        <span className="text-[13px] font-medium text-[#6b7280]">
          {filteredArticles.length}
        </span>
      </div>

      {viewMode === 'list' ? (
        <div className="overflow-x-auto rounded-xl border border-[#e5e7eb] bg-white">
          <div className="grid min-w-[780px] grid-cols-[minmax(0,1fr)_170px_190px_120px] items-center gap-3 border-b border-[#e5e7eb] bg-[#f9fafb] px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
            <span>NAME</span>
            <span>AUTHOR</span>
            <span>RELEASE TIME</span>
            <span className="text-right">ACTIONS</span>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="px-5 py-8 text-center text-[13px] text-[#6b7280]">
              {searchQuery ? 'Artikel tidak ditemukan.' : 'No articles yet.'}
            </div>
          ) : (
            <div className="divide-y divide-[#f3f4f6]">
              {filteredArticles.map((article) => {
                const scheduled = isScheduledFuture(article.releaseDate);
                return (
                  <div
                    key={article.id}
                    className="grid min-w-[780px] grid-cols-[minmax(0,1fr)_170px_190px_120px] items-center gap-3 px-5 py-3.5 text-[13px] hover:bg-[#f9fafb]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="h-3 w-3 shrink-0 rounded-full border border-dashed border-[#9ca3af]" />
                      {article.imageUrl && (
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="h-9 w-12 shrink-0 rounded-md border border-[#e5e7eb] object-cover"
                        />
                      )}
                      <span
                        title={article.title}
                        className="min-w-0 flex-1 truncate font-semibold text-[#111827]"
                      >
                        {article.title}
                      </span>
                    </div>

                    <span
                      title={article.author}
                      className="min-w-0 truncate text-[#4b5563]"
                    >
                      {article.author}
                    </span>

                    <div className="flex min-w-0 flex-col text-[12px]">
                      <span className="truncate text-[#374151] tabular-nums">
                        {formatReleaseDateTime(article.releaseDate)}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          scheduled ? 'text-[#d97706]' : 'text-[#059669]'
                        }`}
                      >
                        {scheduled ? 'Scheduled' : 'Published'}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        aria-label={`Baca ${article.title}`}
                        title="Baca"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#374151] transition hover:bg-[#e5e7eb]/70 hover:text-[#111827]"
                      >
                        <EyeIcon />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(article)}
                        aria-label={`Edit ${article.title}`}
                        title="Edit"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2563eb] transition hover:bg-[#dbeafe]/60"
                      >
                        <PencilIcon />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(article.id)}
                        aria-label={`Hapus ${article.title}`}
                        title="Hapus"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#dc2626] transition hover:bg-[#fee2e2]/70"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={openCreateModal}
            className="flex w-full items-center gap-1.5 border-t border-[#e5e7eb] bg-white px-5 py-3 text-[12px] text-[#6b7280] transition hover:bg-[#f9fafb] hover:text-[#111827]"
          >
            + Add Article
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const scheduled = isScheduledFuture(article.releaseDate);
            return (
              <article
                key={article.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#e5e7eb] bg-white"
              >
                <div>
                  {article.imageUrl && (
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="h-44 w-full object-cover"
                    />
                  )}

                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#6b7280]">
                      <span className="min-w-0 truncate">{article.author}</span>
                      <span className="shrink-0 tabular-nums">
                        {formatReleaseDateTime(article.releaseDate)}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <h2
                        title={article.title}
                        className="min-w-0 flex-1 truncate text-[16px] font-semibold text-[#111827]"
                      >
                        {article.title}
                      </h2>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          scheduled
                            ? 'bg-[#fef3c7] text-[#b45309]'
                            : 'bg-[#d1fae5] text-[#047857]'
                        }`}
                      >
                        {scheduled ? 'Scheduled' : 'Published'}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[#4b5563]">
                      {article.content}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#f3f4f6] bg-[#f9fafb] px-4 py-2">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    aria-label={`Baca ${article.title}`}
                    title="Baca"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#374151] transition hover:bg-[#e5e7eb]/70 hover:text-[#111827]"
                  >
                    <EyeIcon />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(article)}
                      aria-label={`Edit ${article.title}`}
                      title="Edit"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#2563eb] transition hover:bg-[#dbeafe]/60"
                    >
                      <PencilIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(article.id)}
                      aria-label={`Hapus ${article.title}`}
                      title="Hapus"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#dc2626] transition hover:bg-[#fee2e2]/70"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* CRUD Article */}
      {isFormModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-form-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#eceef2] bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#eceef2] pb-3.5">
              <h2
                id="article-form-modal-title"
                className="text-[15px] font-semibold text-[#111827]"
              >
                {editingId ? 'Edit Artikel' : 'Tambah Artikel'}
              </h2>
              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Tutup form"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[12px] text-[#6b7280] transition hover:bg-[#f9fafb] hover:text-[#111827]"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div className="space-y-3.5 rounded-xl border border-[#eceef2] bg-[#fcfcfd] p-3.5">
                <div>
                  <label className="block text-[12px] font-medium text-[#374151]">
                    Judul <span className="text-[#dc2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Masukkan judul artikel"
                    className="mt-1.5 h-9 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[12px] text-[#111827] placeholder-[#9ca3af] outline-none transition focus:border-[#9ca3af]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#374151]">
                    Author <span className="text-[#dc2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, author: e.target.value }))
                    }
                    placeholder="Nama penulis"
                    className="mt-1.5 h-9 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-[12px] text-[#111827] placeholder-[#9ca3af] outline-none transition focus:border-[#9ca3af]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#374151]">
                    Jadwal Rilis <span className="text-[#dc2626]">*</span>
                  </label>
                  <div className="mt-1.5">
                    <InlineDateTimePicker
                      value={formData.releaseDate}
                      onChange={(nextValue) =>
                        setFormData((prev) => ({ ...prev, releaseDate: nextValue }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#374151]">
                    Upload Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="mt-1.5 block w-full rounded-lg border border-[#e5e7eb] bg-white px-2.5 py-1.5 text-[12px] text-[#4b5563] outline-none file:mr-2.5 file:rounded-md file:border file:border-[#e5e7eb] file:bg-[#fcfcfd] file:px-2.5 file:py-1 file:text-[11px] file:font-medium file:text-[#111827] hover:file:bg-[#f3f4f6]"
                  />
                  {formData.imageUrl && (
                    <div className="mt-2.5">
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        className="h-36 w-full rounded-xl border border-[#e5e7eb] object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, imageUrl: '' }))
                        }
                        className="mt-1.5 text-[12px] font-medium text-[#dc2626] hover:underline"
                      >
                        Hapus gambar
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#374151]">
                    Isi Artikel <span className="text-[#dc2626]">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.content}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, content: e.target.value }))
                    }
                    placeholder="Tulis isi artikel di sini..."
                    className="mt-1.5 w-full rounded-lg border border-[#e5e7eb] bg-white p-3 text-[12px] leading-relaxed text-[#111827] placeholder-[#9ca3af] outline-none transition focus:border-[#9ca3af]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="inline-flex h-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white px-3.5 text-[12px] font-medium text-[#374151] transition hover:bg-[#f3f4f6]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex h-8 items-center justify-center rounded-lg bg-[#18181b] px-4 text-[12px] font-medium text-white transition hover:bg-[#27272a]"
                >
                  {editingId ? 'Simpan Perubahan' : 'Simpan Artikel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pop-up Article */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-article-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#eceef2] bg-white p-6 shadow-lg">
            <div className="flex items-start justify-between gap-4 border-b border-[#eceef2] pb-3.5">
              <div>
                <h2
                  id="detail-article-title"
                  className="text-[18px] font-semibold text-[#111827]"
                >
                  {selectedArticle.title}
                </h2>
                <p className="mt-1 text-[12px] text-[#6b7280]">
                  Oleh{' '}
                  <span className="font-medium text-[#374151]">
                    {selectedArticle.author}
                  </span>{' '}
                  - {formatReleaseDateTime(selectedArticle.releaseDate)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Tutup detail artikel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[12px] text-[#6b7280] transition hover:bg-[#f9fafb] hover:text-[#111827]"
              >
                ✕
              </button>
            </div>

            {selectedArticle.imageUrl && (
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                className="mt-4 max-h-72 w-full rounded-xl border border-[#e5e7eb] object-cover"
              />
            )}

            <div className="mt-4 rounded-xl border border-[#eceef2] bg-[#fcfcfd] p-4 whitespace-pre-line text-[13px] leading-relaxed text-[#374151]">
              {selectedArticle.content}
            </div>

            <div className="mt-5 flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  const target = selectedArticle;
                  setSelectedArticle(null);
                  openEditModal(target);
                }}
                className="inline-flex h-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white px-3.5 text-[12px] font-medium text-[#374151] transition hover:bg-[#f3f4f6]"
              >
                Edit Artikel
              </button>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex h-8 items-center justify-center rounded-lg bg-[#18181b] px-4 text-[12px] font-medium text-white transition hover:bg-[#27272a]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ArticlePage;