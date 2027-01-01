import { person } from "@/resources/person";

export function JeremyBio() {
  return (
    <>
      Jeremy is {person.role} and is a director of the{" "}
      <a href="https://www.itt.co.uk/jeremy-smith">Institute of Travel &amp; Tourism (ITT)</a>.
    </>
  );
}
