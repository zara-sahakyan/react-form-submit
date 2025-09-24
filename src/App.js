/** @format */
import { useState } from "react";
import "./App.css";
import Form from "./components/Form/Form";
import Card from "./components/Card/Card";

function App() {
	const [userData, setUserData] = useState([]);

	//formai submit aneluc kanchvox functioon-na
	const handlerSubmit = (e) => {
		e.preventDefault();
		//destructure enq anum form(e.target) objecty
		const [firstName, lastName, age, address] = e.target;

		//nor obyekt enq sarqum, vor formayi mijic value-nery vercnenq
		const newObj = {
			id: new Date().getTime().toString(),
			firstName: firstName.value,
			lastName: lastName.value,
			age: age.value,
			address: address.value,
			isEditing: false,
		};

		//nor sarqac obyekty, piti avelacnenq mer array-in, state poxenq
		setUserData([...userData, newObj]);

		e.target.reset();
	};

	const handlerDelete = (id) => {
		setUserData(
			userData.filter((user) => {
				return user.id !== id;
				//amen angam ekac id-n stuguma ira id-i het(vory vor click anoxna) ete hamnknuma,
				//uremn cuyc chi talis et cardy filtruma
			})
		);
	};

	const handlerEdit = (id) => {
		setUserData(
			userData.map((user) => {
				return user.id == id ? { ...user, isEditing: true } : user;
			}) //id-ov brnum enq nran, um vor click enq anum u sarqum ira isEditing: true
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
