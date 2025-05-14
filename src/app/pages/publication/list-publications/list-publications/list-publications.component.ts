import { Component, Input, OnInit } from '@angular/core';
import { PublicationService } from '../../publication.service';
import { Publication } from 'src/app/models/publication.model';
import { jwtDecode } from 'jwt-decode';
import { Commentaire } from 'src/app/models/Commentaire.model';

interface JwtPayload {
  sub: string;
}

@Component({
  selector: 'app-list-publications',
  templateUrl: './list-publications.component.html',
  styleUrls: ['./list-publications.component.css']
})
export class ListPublicationsComponent implements OnInit {
  publications: (Publication & { likedByCurrentUser?: boolean, showComments?: boolean })[] = [];
  commentInput: { [publicationId: string]: string } = {};
  currentUserId: string | null = null;

  @Input() searchTerm: string = '';
  filteredPublications: (Publication & { likedByCurrentUser?: boolean, showComments?: boolean })[] = [];

  constructor(private publicationService: PublicationService) {}

  ngOnInit(): void {
    this.currentUserId = this.getUserIdFromToken();
    this.getPublications();
  }

  getUserIdFromToken(): string | null {
    const token = localStorage.getItem('access_token');
    if (!token) return null;

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.sub;
    } catch (err) {
      console.error('Erreur de décodage du token', err);
      return null;
    }
  }

  getPublications(): void {
    this.publicationService.getAllPublications().subscribe({
      next: (data) => {
        this.publications = data.map(pub => ({
          ...pub,
          likedByCurrentUser: this.currentUserId && Array.isArray(pub.likes)
            ? pub.likes.includes(this.currentUserId)
            : false,
          comments: pub.comments?.map(comment => ({
            ...comment,
            timestamp: comment.timestamp || Date.now()
          })) || [],
          showComments: false
        }));
        this.filterPublications(); // Appliquer filtre dès chargement
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des publications', err);
      }
    });
  }

  toggleComments(publicationId: string): void {
    const publication = this.publications.find(pub => pub.id === publicationId);
    if (publication) {
      publication.showComments = !publication.showComments;
    }
  }

  onDelete(publicationId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette publication ?')) {
      this.publicationService.deletePublication(publicationId).subscribe({
        next: () => {
          this.publications = this.publications.filter(p => p.id !== publicationId);
          this.filterPublications();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression de la publication', err);
        }
      });
    }
  }

  onLike(publication: Publication): void {
    if (!publication.id || !this.currentUserId) return;

    this.publicationService.addLike(publication.id, this.currentUserId).subscribe({
      next: (updatedPublication) => {
        this.publications = this.publications.map(pub =>
          pub.id === updatedPublication.id
            ? {
                ...updatedPublication,
                likedByCurrentUser: updatedPublication.likes.includes(this.currentUserId!)
              }
            : pub
        );
        this.filterPublications();
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du like', err);
      }
    });
  }

  onAddComment(publicationId: string): void {
    const commentText = this.commentInput[publicationId]?.trim();
    const userId = localStorage.getItem('user_id');

    if (!this.currentUserId || !commentText || !userId) return;

    const comment: Commentaire = {
      userId,
      text: commentText
    };

    this.publicationService.addComment(publicationId, comment).subscribe({
      next: (updatedPublication) => {
        this.publications = this.publications.map(pub =>
          pub.id === updatedPublication.id
            ? {
                ...updatedPublication,
                comments: updatedPublication.comments?.map(c => ({
                  ...c,
                  timestamp: c.timestamp || Date.now()
                })) || [],
                likedByCurrentUser: pub.likedByCurrentUser,
                showComments: pub.showComments
              }
            : pub
        );
        this.commentInput[publicationId] = '';
        this.filterPublications();
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du commentaire', err);
      }
    });
  }

  onDeleteComment(publicationId: string, commentId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce commentaire ?')) {
      this.publicationService.deleteComment(publicationId, commentId).subscribe({
        next: (updatedPublication) => {
          this.publications = this.publications.map(pub =>
            pub.id === updatedPublication.id
              ? {
                  ...updatedPublication,
                  likedByCurrentUser: pub.likedByCurrentUser,
                  showComments: pub.showComments
                }
              : pub
          );
          this.filterPublications();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression du commentaire', err);
        }
      });
    }
  }

  filterPublications(): void {
    const term = this.searchTerm.toLowerCase().trim();

    this.filteredPublications = this.publications.filter(pub => {
      const titleMatch = pub.textContent?.toLowerCase().includes(term);
      const tagMatch = pub.tags?.some(tag =>
        tag.toLowerCase().includes(term.replace('#', ''))
      );
      return titleMatch || tagMatch;
    });
  }
getImageUrl(fileName?: string): string {
  if (!fileName) {
    return ''; // Retourner une chaîne vide ou une image par défaut si l'URL est vide
  }
  const formattedFileName = fileName.replace(/\\/g, '/');
  const imageUrl = `http://localhost:8580/${formattedFileName}`;
  console.log('Image URL:', imageUrl);  // Log pour vérifier l'URL
  return imageUrl;
}




}
