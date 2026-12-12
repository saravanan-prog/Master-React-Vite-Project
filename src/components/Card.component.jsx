
import { Button, Card } from "react-bootstrap";
import appleImage from '../assets/images/apple.jpg'



export default function CardComponent({
    image,
    name,
    price
}) {



    return (
        <>
            <Card>
                <Card.Img
                    variant="top"
                    src={image}
                    alt="product-img"
                    height={100}
                    width={100}
                />
                <Card.Body>
                    <Card.Title>
                        {name}
                    </Card.Title>
                    <Card.Text>
                        Price: ₹{price}
                    </Card.Text>
                    <Button variant="primary">
                        Enroll
                    </Button>
                </Card.Body>
            </Card>
        </>
    )
}