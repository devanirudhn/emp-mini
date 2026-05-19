import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

function ListOfEmps() {
  const [emps, setEmps] = useState([]);
  const navigate = useNavigate();

  const gotoEmpoyee = (empObj) => {
    //navigate to /employee along with selected emp obj
    navigate("/employee", { state: empObj });
  };

  const gotoEditEmpoyee = (empObj) => {
    //navigate to /employee along with selected emp obj
    navigate("/edit-emp",{state:empObj});
  };

  const deleteEmpByID = async (id) => {
    try {
      let res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/emp-api/employees/${id}`, {
        method: "DELETE",
      });
      if (res.status === 200) {
        setEmps(emps.filter((emp) => emp._id !== id));
      }
    } catch (err) {
      console.log("error deleting employee", err);
    }
  };

  useEffect(() => {
    async function getEmps() {
      let res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/emp-api/employees`);
      if (res.status === 200) {
        let resObj = await res.json();
        setEmps(resObj.payload);
      }
    }
    getEmps();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-center text-gray-700 mb-10">List of Employees</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {emps.map((empObj) => (
          <div key={empObj._id} className="bg-white p-6 flex flex-col justify-between text-center rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="mb-6">
              <p className="text-2xl font-bold text-gray-800 mb-2">{empObj.name}</p>
              <p className="text-sm text-gray-500 break-all">{empObj.email}</p>
            </div>
            {/* 3 buttons */}
            <div className="flex justify-center gap-3 flex-wrap">
              <button onClick={() => gotoEmpoyee(empObj)} className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-xl text-white font-medium transition-colors">
                View
              </button>
              <button onClick={()=>gotoEditEmpoyee(empObj)} className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-xl text-white font-medium transition-colors">
                Edit
              </button>
              <button onClick={() => deleteEmpByID(empObj._id)} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl text-white font-medium transition-colors">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListOfEmps;