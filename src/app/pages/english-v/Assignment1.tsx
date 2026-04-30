import { AssignmentPage } from "../../components/AssignmentPage";
import assignmentData from "../../../data/english-v/assignment1.json";

export default function EnglishVAssignment1() {
  return (
    <AssignmentPage
      data={assignmentData}
      homeRoute="/english-v"
      homeLabel="English V"
    />
  );
}
