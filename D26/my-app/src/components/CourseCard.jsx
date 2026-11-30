import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CourseCard({ course, isRegistered, onRegister }) {
    const formatPrice = (price) => {
        if (price === 0) return "Miễn phí";
        return `${price.toLocaleString("vi-VN")} ₫`;
    };

    return (
        <Card
            className={`flex flex-col justify-between transition-all duration-200 ${
                isRegistered
                    ? "border-primary ring-2 ring-primary shadow-md bg-card"
                    : "border-border hover:shadow-sm"
            }`}
        >
            <CardHeader className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg font-semibold leading-snug">
                        {course.name}
                    </CardTitle>
                    {isRegistered && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            <i className="fa-solid fa-check text-xs"></i>
                            Đang chọn
                        </span>
                    )}
                </div>
                <CardDescription className="flex items-center gap-2 pt-1 text-xs">
                    <i className="fa-solid fa-layer-group text-muted-foreground"></i>
                    <span>Cấp độ: {course.level}</span>
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-2">
                <div className="flex items-center justify-between border-t border-border pt-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <i className="fa-solid fa-tag"></i>
                        <span>Học phí:</span>
                    </div>
                    <div className="text-base font-bold text-foreground">
                        {formatPrice(course.price)}
                    </div>
                </div>

                <div className="pt-2">
                    <Button
                        type="button"
                        variant={isRegistered ? "secondary" : "default"}
                        className="w-full cursor-pointer"
                        onClick={() => onRegister(course.id)}
                    >
                        {isRegistered ? (
                            <>
                                <i className="fa-solid fa-check mr-2"></i>
                                Đã đăng ký
                            </>
                        ) : (
                            <>
                                <i className="fa-solid fa-arrow-right mr-2"></i>
                                Đăng ký
                            </>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
