import React from 'react'

import Card from 'react-bootstrap/Card';
function LibMore() {
  return (
    <>
      <div className="container-fluid " id='mainlibdiv'>
        <div className="row ps-4 pe-4">
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://images-na.ssl-images-amazon.com/images/I/61qIf6Ip+lL._SX341_BO1,204,203,200_.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Khasakkinte Itihasam</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: O.V. Vijayan</p>
                ₹ 250
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://www.lookabook.in/wp-content/uploads/2020/12/99116735777297-MANUSHYAN-ORU-AMUKAM-1.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Manushyanu Oru Aamukham</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Subhash Chandran</p>
                ₹ 350
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://rukminim1.flixcart.com/image/1408/1408/book/3/6/2/aarachar-original-imadx2atrnudtfz8.jpeg?q=90" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Aarachar</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: K.R. Meera</p>
                ₹ 400
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://m.media-amazon.com/images/I/51+56aI6x9L._SY344_BO1,204,203,200_.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Kayar</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Thakazhi Sivasankara</p>
                ₹ 500
              </Card.Text>
            </Card.Body>
          </Card> </div>
        </div>

        {/* second row */}
        <div className="row ps-4 pe-4">
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://m.media-amazon.com/images/I/41L2hWlq3RL.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Balyakalasakhi</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Vaikom Muhammad Basheer</p>
                ₹ 200
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://www.mbibooks.com/mbibooks_details/uploads/2023/07/NINTE-ORMAKKU1.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Ninte Ormakku</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: M.T. Vasudevan Nair</p>
                ₹ 150
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://m.media-amazon.com/images/I/41ski0zZ19L._SY346_.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Vishakanyaka</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: M.Mukundan</p>
                ₹ 300
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1283726170i/9242236.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Aadujeevitham</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Benyamin</p>
                ₹ 400
              </Card.Text>
            </Card.Body>
          </Card> </div>
        </div>

        {/* third row */}
        <div className="row ps-4 pe-4">
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/18144590.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>The Alchemist</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Paulo Coelho</p>
                ₹ 299
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://th.bing.com/th/id/R.652eca8c8a9ee5dc68bcc188d38d8fab?rik=MsBB1SSLKMXbLQ&riu=http%3a%2f%2fa4.mzstatic.com%2fus%2fr30%2fVideo%2fv4%2f36%2f72%2f4f%2f36724fe3-8f39-dd88-e3aa-3a42da734c39%2fGRAV00290.jpg&ehk=P%2fx4Ls%2fGa2KPvp2UrkdI11ihRwiBnSx6mkuYapha2DE%3d&risl=1&pid=ImgRaw&r=0" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>The Secret</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Rhonda Byrne</p>
                ₹ 300
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://i0.wp.com/www.bookishelf.com/wp-content/uploads/2019/11/Book-Review-The-Palace-of-Illusions-by-Chitra-Banerjee-Divakaruni-scaled.jpg?resize=269%2C410&ssl=1" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>The Palace of Illusions</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Chitra Banerjee</p>
                ₹ 399
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://images.thenile.io/r1000/9780007458424.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>The Hobbit</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: J.R.R Tolkien</p>
                ₹ 499
              </Card.Text>
            </Card.Body>
          </Card> </div>
        </div>

        {/* fourth row */}
        <div className="row ps-4 pe-4">
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781451674187/the-odyssey-9781451674187_hr.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>The Odyssey</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Homer</p>
                ₹ 315
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://cdn2.penguin.com.au/covers/original/9781784877736.jpg" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Brave New World</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: Aldous Huxley</p>
                ₹ 350
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://cdn11.bigcommerce.com/s-gibnfyxosi/images/stencil/1920w/products/154740/156431/51eq24cRtRL__98083.1615576774.jpg?c=1" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>The Lord of the Rings</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: J.R.R. Tolkien</p>
                ₹ 407
              </Card.Text>
            </Card.Body>
          </Card> </div>
          <div className="col-lg-3 col-md-6 col-12 d-flex justify-content-center"><Card id='bookcards'>
            <Card.Img variant="top" src="https://th.bing.com/th/id/R.f1a9e3c8bc035c96fc71fc30654f8829?rik=%2f8g%2f5S0nZQFRzA&riu=http%3a%2f%2fis4.mzstatic.com%2fimage%2fthumb%2fPublication3%2fv4%2fd2%2fc0%2f2f%2fd2c02f2a-a388-3310-95e2-34ab4d65d0cd%2fsource%2f1400x2040sr.jpg&ehk=uo9TbqAO4CwKCQ%2fdjPXaAaNxaAlE%2bqpPuIhXfi4Tiys%3d&risl=&pid=ImgRaw&r=0" className='h-75' />
            <Card.Body className='text-center'>
              <Card.Title style={{ color: "rgb(94, 5, 54)" }}>Harry Potter and the Sorcerer's Stone</Card.Title>
              <Card.Text style={{ color: "rgb(133, 16, 80)", fontWeight: "bold" }}>
                <p>Author: J.k Rowling </p>
                ₹ 415
              </Card.Text>
            </Card.Body>
          </Card> </div>
        </div>

      </div>
    </>
  )
}

export default LibMore