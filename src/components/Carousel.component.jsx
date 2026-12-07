import Carousel from "react-bootstrap/Carousel"

export default function CarouselComponent() {


    return (
        <div>
            <div className="container mt-4">

                <Carousel>
                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://picsum.photos/id/1018/900/300"
                            alt="First slide"
                        />
                        <Carousel.Caption>
                            <h3>First Slide</h3>
                            <p>Welcome to our application</p>
                        </Carousel.Caption>
                    </Carousel.Item>

                    <Carousel.Item>
                        <img
                            className="d-block w-100"
                            src="https://picsum.photos/id/1015/900/300"
                            alt="Second slide"
                        />
                        <Carousel.Caption>
                            <h3>Second Slide</h3>
                            <p>Explore our features</p>
                        </Carousel.Caption>
                    </Carousel.Item>

                </Carousel>

            </div>
        </div>
    )
}