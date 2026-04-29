import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container } from "react-bootstrap";

// Variable prénom
const firstName = "Aziz"; // change ou laisse vide ""

function App() {
  return (
    <>
      <Container className="mt-5">

        {/* Carte contenant les composants */}
        <Card style={{ width: "18rem", margin: "auto" }}>
          <Card.Img 
            variant="top" 
            src="https://via.placeholder.com/150" 
          />
          <Card.Body>
            <Card.Title>Nom du produit</Card.Title>
            <Card.Text>
              Description du produit ici.
            </Card.Text>
            <Card.Text>
              Prix : 100€
            </Card.Text>
          </Card.Body>
        </Card>

        {/* Message Bonjour */}
        <h3 className="text-center mt-4">
          {firstName ? `Bonjour ${firstName}` : "Bonjour !"}
        </h3>

        {/* Image conditionnelle */}
        {firstName && (
          <div className="text-center mt-3">
            <img
              src="https://via.placeholder.com/200"
              alt="profil"
            />
          </div>
        )}

      </Container>
    </>
  );
}

export default App;