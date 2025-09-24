import Form from '../Form/Form';
import './Card.css';

function Card({userData, handlerDelete, handlerEdit, handlerSubmit}) {
  return (
    <div className="Card-users">
      {userData.map (user => {
        return user.isEditing
          ? <form className="Form newForm" onSubmit={handlerSubmit}>
              <input type="text" placeholder="first name" />
              <input type="text" placeholder="last name" />
              <input type="text" placeholder="age" />
              <input type="text" placeholder="address" />
              <button type="submit" className="submit-btn">Submit</button>
            </form>
          : <div className="userCard" key={user.id}>
              <h5>User Details</h5>
              <p>{user.id}</p>
              <p>{user.firstName}</p>
              <p>{user.lastName}</p>
              <p>{user.age}</p>
              <p>{user.address}</p>
              <div className="btn-wrapper">
                <button
                  onClick={() => {
                    handlerDelete (user.id);
                    //map-ov pttveluc handlerDelete-in poxancum enq useri id-n
                  }}
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    handlerEdit (user.id);
                    //map-ov pttveluc handlerEdit-in poxancum enq useri id-n
                  }}
                >
                  Edit
                </button>
              </div>
            </div>;
      })}
    </div>
  );
}

export default Card;
