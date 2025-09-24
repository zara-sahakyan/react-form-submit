/** @format */
import { useState } from "react";
import "./App.css";
import Form from "./components/Form/Form";
import Card from "./components/Card/Card";

function App() {
	const [userData, setUserData] = useState([]);

	const handlerSubmit = (e) => {
		e.preventDefault();
		const [firstName, lastName, age, address] = e.target;

		const newObj = {
			id: new Date().getTime().toString(),
			firstName: firstName.value,
			lastName: lastName.value,
			age: age.value,
			address: address.value,
			isEditing: false,
		};
		setUserData([...userData, newObj]);

		e.target.reset();
	};

	const handlerDelete = (id) => {
		setUserData(
			userData.filter((user) => {
				return user.id !== id;
			})
		);
	};

	const handlerEdit = (id) => {
		setUserData(
			userData.map((user) => {
				return user.id == id ? { ...user, isEditing: true } : user;
			}) 
		);
	};
	return (
		<div className="App">
			<h3>My Form</h3>
			<Form handlerSubmit={handlerSubmit} />
			<Card
				userData={userData}
				handlerDelete={handlerDelete}
				handlerEdit={handlerEdit}
				handlerSubmit={handlerSubmit}
			/>
		</div>
	);
}

export default App;
