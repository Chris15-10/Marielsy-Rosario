import { AssignmentPage } from "../../components/AssignmentPage";
import assignmentData from "../../../data/english-v/assignment2.json";

export default function EnglishVAssignment2() {
  return (
    <AssignmentPage
      data={assignmentData}
      homeRoute="/english-v"
      homeLabel="English V"
    />
  );
}
