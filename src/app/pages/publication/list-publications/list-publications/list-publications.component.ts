import { Component, OnInit } from '@angular/core';
import { PublicationService } from '../../publication.service';
import { Publication } from 'src/app/models/publication.model';


@Component({
  selector: 'app-list-publications',
  templateUrl: './list-publications.component.html',
  styleUrls: ['./list-publications.component.css']
})
export class ListPublicationsComponent implements OnInit {
  publications: Publication[] = [];

  constructor(private publicationService: PublicationService) {}

  ngOnInit(): void {
    // Récupérer toutes les publications lors de l'initialisation du composant
    this.getPublications();
  }

  getPublications(): void {
    this.publicationService.getAllPublications().subscribe({
      next: (data) => {
        this.publications = data;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des publications', err);
      }
    });
  }
}
