import React from 'react'
import Card from 'react-bootstrap/Card';

const Player = ({player}) => {
  return (
   <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={player.image}/>
      <Card.Body>
        <Card.Title>{player.name}</Card.Title>
        <Card.Text>
          <p>Nationality: {player.nationality}</p>
          <p>jerseyNumber: {player.jerseyNumber}</p>
          <p>Age: {player.age}</p>

        </Card.Text>
      </Card.Body>
      </Card>
  )
}

export default Player
