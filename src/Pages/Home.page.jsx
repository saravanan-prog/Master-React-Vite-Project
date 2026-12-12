import { Container } from "react-bootstrap"
import CarouselComponent from "../components/Carousel.component"
import CardComponent from "../components/Card.component"

export default function HomePage(){

     const courses = [
        { id: 1, name: "React JS", price: 5000},
        { id: 2, name: "Angular", price: 6000 },
        { id: 3, name: "Node JS", price: 4000 }
    ]

    return(
        <>
            <div>
                <div className="h5">Home Page</div>
                <Container>
                    <CarouselComponent />
                </Container>
                <Container className="mt-3">
                    <CarouselComponent/>
                </Container>

                <Container className="mt-3">
                    {courses.map((course,key) => (
                        <div key={key}>
                            <CardComponent 
                                image = {course?.image} 
                                name  = {course?.name}
                                price = {course?.price}
                            />
                        </div>
                        
                    ))}
                   
                </Container>
            </div>
    
        </>
    )
}