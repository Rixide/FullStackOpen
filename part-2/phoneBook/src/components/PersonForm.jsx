

const PersonForm = ({name, phone,handleSubmit, handleName, handlePhone}) => {

    return(
         <form onSubmit={handleSubmit}>
        <div>
          <input  value={name} onChange={handleName}/>
        </div>
        <div>
          <input  value={phone} onChange={handlePhone}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
    )
}

export default PersonForm;