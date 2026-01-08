describe('Navigation', () => {
	it('should navigate to the home page', () => {
		cy.visit('/');
		cy.contains('h1', 'Evaluasi Mandiri Peningkatan Mutu Madrasah Nasional');
	});
	it('should show footer', () => {
		cy.visit('/');
		cy.scrollTo('bottom');
		cy.findByText('© Copyright Kementrian Agama RI 2019 - 2022').should(
			'be.visible'
		);
	});
});

export {};
