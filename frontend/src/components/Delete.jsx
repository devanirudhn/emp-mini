import axios from "axios";

const deleteEmployee = async (id) => {
  try {
    let res = await axios.delete(`http://localhost:3000/employees/${id}`);
    console.log(res.data.message);
    alert("Employee deleted successfully");

    // Optional: refresh UI after delete
    getEmployees(); // call your fetch function
  } catch (err) {
    console.error(err);
    alert("Error deleting employee");
  }
};