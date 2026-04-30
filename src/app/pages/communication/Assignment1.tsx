import { AssignmentPage } from "../../components/AssignmentPage";
import assignmentData from "../../../data/communication/assignment1.json";

export default function CommunicationAssignment1() {
  return (
    <AssignmentPage
      data={assignmentData}
      homeRoute="/communication"
      homeLabel="Communication"
    />
  );
}
