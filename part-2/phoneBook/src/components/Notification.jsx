const Notification = ({errorMessage}) => {
    const style  = {
        fontSize:15,
        color:'green',
        padding:10,
        margin:10,
        borderSize:8,
        borderStyle: 'solid',
        borderColor: 'green',
        borderRadius: 10,
        backgroundColor:'lightgray',
    }

    if(errorMessage.length == 0  ){
        return null
    }

    return(
       <div style={errorMessage[0] === 'error'? {...style, color: 'red', borderColor:'red'} :style}>
            {errorMessage[1]}
        </div>
    )
}

export default Notification;