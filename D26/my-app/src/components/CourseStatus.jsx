export function CourseStatus({ registeredCourse }) {
    const formatPrice = (price) => {
        if (price === 0) return "Miễn phí";
        return `${price.toLocaleString("vi-VN")} ₫`;
    };

    return (
        <div className="rounded-xl border border-border bg-muted/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2">
                <i className="fa-solid fa-circle-info text-primary text-base"></i>
                <span className="text-sm font-medium text-foreground">
                    Trạng thái đăng ký:
                </span>
                {registeredCourse ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                        <i className="fa-solid fa-circle-check text-primary"></i>
                        {registeredCourse.name}
                    </span>
                ) : (
                    <span className="text-sm italic text-muted-foreground">
                        Chưa chọn khóa học
                    </span>
                )}
            </div>

            {registeredCourse && (
                <div className="text-xs text-muted-foreground">
                    Mức độ:{" "}
                    <span className="font-medium text-foreground">
                        {registeredCourse.level}
                    </span>{" "}
                    | Giá:{" "}
                    <span className="font-semibold text-foreground">
                        {formatPrice(registeredCourse.price)}
                    </span>
                </div>
            )}
        </div>
    );
}
