"use client";

import { useState, useMemo, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  MoreVertical,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  Edit,
  Trash2,
  Eye,
  FileText,
  Inbox,
} from "lucide-react";

export interface Column<T> {
  key: keyof T;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
  width?: string;
}

export interface Action<T> {
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  variant?: "default" | "danger" | "success";
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  actions?: Action<T>[];
  searchable?: boolean;
  filterable?: boolean;
  pagination?: boolean;
  pageSize?: number;
  loading?: boolean;
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  onRowClick?: (row: T) => void;
  onSelectionChange?: (ids: string[]) => void;
  bulkActions?: (selectedIds: string[]) => React.ReactNode;
}

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  actions,
  searchable = true,
  filterable = true,
  pagination = true,
  pageSize = 10,
  loading = false,
  emptyMessage = "No data available",
  emptyIcon,
  onRowClick,
  onSelectionChange,
  bulkActions,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [filterValue, setFilterValue] = useState("");
  const [openActionRow, setOpenActionRow] = useState<string | null>(null);

  // Reset page when search/filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeFilter, filterValue]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!openActionRow) return;
    const clickHandler = () => setOpenActionRow(null);
    const keyHandler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenActionRow(null); };
    document.addEventListener("click", clickHandler);
    document.addEventListener("keydown", keyHandler);
    return () => {
      document.removeEventListener("click", clickHandler);
      document.removeEventListener("keydown", keyHandler);
    };
  }, [openActionRow]);

  const filteredAndSorted = useMemo(() => {
    let result = [...data];

    if (searchQuery) {
      result = result.filter((row) =>
        columns.some((col) =>
          String(row[col.key] ?? "").toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    if (activeFilter && filterValue) {
      const col = columns.find((c) => String(c.key) === activeFilter);
      if (col) {
        result = result.filter((row) =>
          String(row[col.key] ?? "").toLowerCase().includes(filterValue.toLowerCase())
        );
      }
    }

    if (sortColumn) {
      result.sort((a, b) => {
        const aVal = a[sortColumn];
        const bVal = b[sortColumn];
        if (typeof aVal === "string" && typeof bVal === "string") {
          return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
        }
        return 0;
      });
    }

    return result;
  }, [data, searchQuery, sortColumn, sortDirection, activeFilter, filterValue, columns]);

  const totalPages = Math.ceil(filteredAndSorted.length / pageSize);
  const paginated = useMemo(() => {
    if (!pagination) return filteredAndSorted;
    const start = (currentPage - 1) * pageSize;
    return filteredAndSorted.slice(start, start + pageSize);
  }, [filteredAndSorted, currentPage, pageSize, pagination]);

  // Use actual IDs for selection (not indices)
  const getRowId = (row: T) => String(row.id ?? JSON.stringify(row));

  const toggleRow = (id: string) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelectedIds(next);
    onSelectionChange?.(Array.from(next));
  };

  const toggleAll = () => {
    const pageIds = paginated.map(getRowId);
    const allSelected = pageIds.every((id) => selectedIds.has(id));
    const next = new Set(selectedIds);
    if (allSelected) {
      pageIds.forEach((id) => next.delete(id));
    } else {
      pageIds.forEach((id) => next.add(id));
    }
    setSelectedIds(next);
    onSelectionChange?.(Array.from(next));
  };

  const clearFilters = () => {
    setSearchQuery("");
    setActiveFilter(null);
    setFilterValue("");
    setCurrentPage(1);
  };

  const handleSort = (col: keyof T) => {
    if (sortColumn === col) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortColumn(col);
      setSortDirection("asc");
    }
  };

  const pageIds = paginated.map(getRowId);
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
  const somePageSelected = pageIds.some((id) => selectedIds.has(id));

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-5 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="animate-pulse h-14 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 sm:px-5 py-3 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          {searchable && (
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
              <input
                type="search"
                placeholder="Search…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition-all"
              />
            </div>
          )}

          {filterable && (
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`p-2 rounded-lg text-sm transition-colors flex items-center gap-1.5 ${
                showFilters || activeFilter
                  ? "bg-blue-50 text-blue-600 border border-blue-200"
                  : "hover:bg-gray-100 text-gray-500 border border-transparent"
              }`}
              aria-label="Toggle filters"
            >
              <Filter className="h-3.5 w-3.5" />
              <span className="hidden sm:inline text-xs font-medium">Filter</span>
            </button>
          )}

          {(searchQuery || activeFilter) && (
            <button
              onClick={clearFilters}
              className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold">
              {selectedIds.size} selected
            </span>
          )}
          <span className="text-xs text-gray-400">
            {filteredAndSorted.length} result{filteredAndSorted.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Filters */}
      {showFilters && filterable && (
        <div className="px-4 sm:px-5 py-3 border-b border-gray-100 bg-gray-50/50">
          <div className="flex flex-wrap gap-2">
            {columns.filter((c) => c.filterable).map((col) => (
              <button
                key={String(col.key)}
                onClick={() => {
                  setActiveFilter(activeFilter === String(col.key) ? null : String(col.key));
                  setFilterValue("");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeFilter === String(col.key)
                    ? "bg-blue-500 text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-gray-300"
                }`}
              >
                {col.title}
              </button>
            ))}
          </div>
          {activeFilter && (
            <input
              type="text"
              placeholder={`Filter by ${columns.find((c) => String(c.key) === activeFilter)?.title ?? ""}…`}
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              className="mt-2 w-full sm:w-56 px-3 py-1.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
            />
          )}
        </div>
      )}

      {/* Bulk actions bar */}
      {selectedIds.size > 0 && bulkActions && (
        <div className="px-4 sm:px-5 py-2.5 bg-blue-50 border-b border-blue-100">
          {bulkActions(Array.from(selectedIds))}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-100">
            <tr className="bg-gray-50/60">
              <th className="w-10 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={allPageSelected}
                  ref={(el) => { if (el) el.indeterminate = somePageSelected && !allPageSelected; }}
                  onChange={toggleAll}
                  aria-label="Select all on page"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
              </th>
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  style={{ width: col.width }}
                  className={`px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider select-none ${
                    col.sortable ? "cursor-pointer hover:bg-gray-100 transition-colors" : ""
                  }`}
                  onClick={() => col.sortable && handleSort(col.key)}
                  aria-sort={
                    sortColumn === col.key
                      ? sortDirection === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  <div className="flex items-center gap-1.5">
                    {col.title}
                    {col.sortable && sortColumn === col.key && (
                      sortDirection === "asc"
                        ? <ArrowUp className="h-3 w-3 text-blue-500" />
                        : <ArrowDown className="h-3 w-3 text-blue-500" />
                    )}
                  </div>
                </th>
              ))}
              {actions && <th className="w-12 px-4 py-3" aria-label="Actions" />}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    {emptyIcon ?? <Inbox className="w-12 h-12 text-gray-200" />}
                    <p className="text-sm text-gray-500 font-medium">{emptyMessage}</p>
                    {(searchQuery || activeFilter) && (
                      <button
                        onClick={clearFilters}
                        className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((row) => {
                const rowId = getRowId(row);
                const selected = selectedIds.has(rowId);
                return (
                  <tr
                    key={rowId}
                    className={`transition-colors ${
                      selected ? "bg-blue-50/40" : "hover:bg-gray-50/60"
                    } ${onRowClick ? "cursor-pointer" : ""}`}
                    onClick={() => onRowClick?.(row)}
                  >
                    <td className="px-4 py-3.5">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={(e) => { e.stopPropagation(); toggleRow(rowId); }}
                        onClick={(e) => e.stopPropagation()}
                        aria-label="Select row"
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </td>
                    {columns.map((col) => (
                      <td key={String(col.key)} className="px-4 py-3.5 text-gray-700">
                        {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "—")}
                      </td>
                    ))}
                    {actions && (
                      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenActionRow(openActionRow === rowId ? null : rowId);
                            }}
                            aria-label="Row actions"
                            aria-haspopup="true"
                            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                          >
                            <MoreVertical className="h-4 w-4 text-gray-400" />
                          </button>
                          {openActionRow === rowId && (
                            <div
                              className="absolute right-0 top-full mt-1 w-48 sm:w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-20"
                              role="menu"
                            >
                              {actions.map((action, i) => (
                                <button
                                  key={i}
                                  role="menuitem"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenActionRow(null);
                                    action.onClick(row);
                                  }}
                                  className={`w-full px-3 py-2.5 text-left text-sm flex items-center gap-2.5 transition-colors ${
                                    action.variant === "danger"
                                      ? "text-red-600 hover:bg-red-50"
                                      : action.variant === "success"
                                      ? "text-green-600 hover:bg-green-50"
                                      : "text-gray-700 hover:bg-gray-50"
                                  }`}
                                >
                                  {action.icon}
                                  {action.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && totalPages > 1 && (
        <div className="px-4 sm:px-5 py-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredAndSorted.length)} of{" "}
            {filteredAndSorted.length} results
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
              .reduce<(number | "…")[]>((acc, p, idx, arr) => {
                if (idx > 0 && (p as number) - (arr[idx - 1] as number) > 1) acc.push("…");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "…" ? (
                  <span key={`e${i}`} className="px-1 text-gray-400 text-sm select-none">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p as number)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                      currentPage === p
                        ? "bg-blue-500 text-white shadow-sm"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export const ActionIcons = {
  view: <Eye className="h-4 w-4" />,
  edit: <Edit className="h-4 w-4" />,
  delete: <Trash2 className="h-4 w-4" />,
  approve: <Check className="h-4 w-4" />,
  reject: <X className="h-4 w-4" />,
  viewPage: <FileText className="h-4 w-4" />,
};
