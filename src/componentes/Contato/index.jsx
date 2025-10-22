export function Contato(){
    return(
        <section id='contato' className='py-5 bg-white'>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-lg-6 text-center'>
                        <h2 className='section-title mb-4'>Entre em Contato</h2>
                        <p className='text-muted mb-5'>Estamos sempre prontos para atendê-lo. Escolha seu canal preferido:</p>
                        <div className="social-icons">
                        <a href="https://instagram.com" target="_blank" className="social-icon" aria-label="Instagram">
                        <i className="bi bi-instagram"></i> </a>
                            
                            <a href="https://wa.me/5511999999999" target="_blank" className="social-icon" aria-label="WhatsApp">
                            <i className="bi bi-whatsapp"></i>
                        </a>
                </div>
                    </div>
                </div>
            </div>

        </section>
    )
}