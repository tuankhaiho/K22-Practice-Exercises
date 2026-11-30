import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function CourseSearch({ searchTerm, onSearchChange }) {
    return (
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-2">
            <Label
                htmlFor="search-course"
                className="text-sm font-medium flex items-center gap-2"
            >
                <i className="fa-solid fa-magnifying-glass text-muted-foreground"></i>
                Tìm kiếm khóa học theo tên:
            </Label>
            <div className="relative">
                <Input
                    id="search-course"
                    type="text"
                    placeholder="Nhập tên khóa học cần tìm (ví dụ: Front-end, ReactJS...)"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full text-sm"
                />
            </div>
        </div>
    );
}
