import { CourseCard } from "./CourseCard";

export function CourseList({ courses, registeredCourseId, onRegister }) {
    if (courses.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-border p-10 text-center space-y-3 bg-muted/20">
                <i className="fa-solid fa-circle-info text-3xl text-muted-foreground"></i>
                <p className="text-base font-medium text-muted-foreground">
                    Không tìm thấy khóa học nào
                </p>
                <p className="text-xs text-muted-foreground">
                    Vui lòng thử tìm kiếm bằng từ khóa khác.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
                <CourseCard
                    key={course.id}
                    course={course}
                    isRegistered={course.id === registeredCourseId}
                    onRegister={onRegister}
                />
            ))}
        </div>
    );
}
