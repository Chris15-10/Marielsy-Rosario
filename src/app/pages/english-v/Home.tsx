import { CourseHome } from "../../components/CourseHome";
import courseData from "../../../data/english-v/course.json";

export default function EnglishVHome() {
  return <CourseHome data={courseData} />;
}
