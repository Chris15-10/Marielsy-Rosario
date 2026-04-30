import { CourseHome } from "../../components/CourseHome";
import courseData from "../../../data/communication/course.json";

export default function CommunicationHome() {
  return <CourseHome data={courseData} />;
}
