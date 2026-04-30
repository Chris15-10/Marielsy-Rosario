import { AssignmentPage } from "../../components/AssignmentPage";
import assignmentData from "../../../data/english-v/assignment3.json";

export default function EnglishVAssignment3() {
  return (
    <AssignmentPage
      data={assignmentData}
      homeRoute="/english-v"
      homeLabel="English V"
    />
  );
}
