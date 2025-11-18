// import axios from "axios";
// import Image from "next/image";
// import { useState ,ChangeEvent, FormEvent} from "react";
// interface FormData {
//   name: string;
//   email: string;
// }
// export default function Home() {
//   const [frm,setfrm]=useState({})
//   function datainsert(e: ChangeEvent<HTMLInputElement>){
//     const{name,value}=e.target
//     setfrm({...frm,[name]:value})
//   }
// function datasubmit(e: FormEvent<HTMLFormElement>){
// e.preventDefault();
// axios.post('http://localhost:3001/Practice',frm)

// .then(() => alert('Data inserted successfully'))
// }

//   return (
//   <>
//   <h1>insert form</h1>

// <form onSubmit={datasubmit}>
//   name: <input type="text" name="name"  onChange={datainsert}/>
//   email: <input type="email" name="email" onChange={datainsert} />
// </form>
//   </>
//   );
// }


import axios from "axios";
import { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
}

export default function Home() {
  const [frm, setfrm] = useState({ name: "", email: "" });

  // Input change handler
  const datainsert = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setfrm({ ...frm, [name]: value });
  };

  // Form submit handler
  const datasubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/Practice", frm);
      console.log("Response:", res.data);
      alert("Data inserted successfully");
      setfrm({ name: "", email: "" }); // Form reset
    } catch (err) {
      console.error("Error inserting data:", err);
      alert("Failed to insert data");
    }
  };

  return (
    <div>
      <h1>Insert Form</h1>
      <form onSubmit={datasubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={frm.name}
            onChange={datainsert}
            required
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={frm.email}
            onChange={datainsert}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
