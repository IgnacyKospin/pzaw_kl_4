import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';

function NavBar(){
  return (  
    <>   
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>
    </> 
  )
}
function AppFooter(){
  return (<>
    {/* <!-- FOOTER --> */}
      <footer className="text-center text-secondary small mt-5">
        Event Guest Manager &copy; 2026
      </footer>
  </>)
}

enum ticketType {
  standard = "Standard",
  vip = "vip",
  student = "student"
}
interface Guest{
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: ticketType
}


const initialGuests: Guest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: ticketType.standard,
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: ticketType.vip,
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: ticketType.student,
  },
];



interface PropsGuestItem{
  guest: Guest
}
function GuestItem(props: PropsGuestItem){
  var initials = props.guest.name.trim().split(" ");
  initials = [initials[0].charAt(0), initials[1].charAt(0)];
  return (
    <article className="list-group-item px-0 py-3">
                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      {initials[0]}{initials[1]}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {props.guest.name}
                      </div>
                      <div className="small text-secondary">
                        {props.guest.email}
                      </div>
                      <div className="small text-secondary">
                        {props.guest.phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {props.guest.ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
  )
}

function GuestRegistration(){
  return (
            <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form>

                <div className="mb-3">
                  <label className="form-label">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    className="form-control is-invalid"
                    placeholder="Jan Kowalski"
                  />
                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>

                  <label className='form-label'>
                    Adres email
                    <input 
                    type='email'
                    className='form-control is-invalid'
                    placeholder='emailman@gmail.com'/>
                  </label>
                </div>



                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>
  )
}


function App() {
  const [Guests, SetGuests] = useState<Guest[]>(initialGuests);
  return (
    <>
      <NavBar />

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form>

                <div className="mb-3">
                  <label className="form-label">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    className="form-control is-invalid"
                    placeholder="Jan Kowalski"
                  />
                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>
                </div>


                {/* TODO: Registration form */}

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                
                {Guests.map(guest => (
                  <GuestItem key={guest.id} guest={guest} />
                ))}
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        <AppFooter />

      </main>
    </>
  )
}

export default App
