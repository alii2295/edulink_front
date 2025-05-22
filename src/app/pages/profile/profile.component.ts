import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/auth/auth.services';
import { User } from 'src/app/models/user';
import { Publication } from 'src/app/models/publication.model';
import { PublicationService } from '../publication/publication.service';
import { UserService } from './UserService';
import { Router } from '@angular/router';

interface ExtendedPublication extends Publication {
  likedByCurrentUser?: boolean;
  showComments?: boolean;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  publications: ExtendedPublication[] = [];
  loading = true;
  loadingPublications = false;
  editMode = false;
  profileForm: FormGroup;
  selectedFile: File | null = null;
  previewImage: string | ArrayBuffer | null = null;

  constructor(
    private authService: AuthService,
    private publicationService: PublicationService,
    private userService: UserService,
    private fb: FormBuilder,
        private router: Router,
    
  ) {
    this.profileForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      bio: [''],
      address: [''],
      fieldOfStudy: ['']
    });
  }

  ngOnInit(): void {
    this.authService.getUserInfo().subscribe({
      next: (data: User) => {
        this.user = data;
        this.loading = false;
        this.initForm();

        if (this.user?.id) {
          this.loadUserPublications(this.user.id);
        }
      },
      error: (err) => {
        console.error('Erreur lors de la récupération du profil :', err);
        this.loading = false;
      }
    });
  }

  initForm(): void {
    if (this.user) {
      this.profileForm.patchValue({
        firstname: this.user.firstname,
        lastname: this.user.lastname,
        email: this.user.email,
        bio: this.user.bio || '',
        address: this.user.address || '',
        fieldOfStudy: this.user.fieldOfStudy || ''
      });
    }
  }

  loadUserPublications(userId: string): void {
    this.loadingPublications = true;
    this.publicationService.getPublicationsByUser(userId).subscribe({
      next: (publications: Publication[]) => {
        this.publications = publications.map(pub => ({
          ...pub,
          likedByCurrentUser: false,
          showComments: false
        }));
        this.loadingPublications = false;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des publications :', err);
        this.loadingPublications = false;
      }
    });
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    if (this.editMode && this.user) {
      this.initForm();
    }
  }
 logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/']);
  }
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      // Créer une preview de l'image
      const reader = new FileReader();
      reader.onload = () => {
        this.previewImage = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.profileForm.valid && this.user) {
      const updatedUser = { ...this.user, ...this.profileForm.value };
      
      this.userService.updateUser(this.user.id, updatedUser).subscribe({
        next: (user) => {
          this.user = user;
          this.editMode = false;
          
          // Mettre à jour l'image si une nouvelle a été sélectionnée
          if (this.selectedFile && this.user) {
            this.userService.uploadProfileImage(this.user.id, this.selectedFile).subscribe({
              next: (imageUrl) => {
                if (this.user) {
                  this.user.profileImage = imageUrl;
                }
                this.selectedFile = null;
                this.previewImage = null;
              },
              error: (err) => {
                console.error('Erreur lors du téléchargement de limage:', err);
              }
            });
          }
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour du profil:', err);
        }
      });
    }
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

  onDelete(publicationId: string) {
    if (!publicationId) return;

    if (confirm('Voulez-vous vraiment supprimer cette publication ?')) {
      this.publicationService.deletePublication(publicationId).subscribe({
        next: () => {
          this.publications = this.publications.filter(pub => pub.id !== publicationId);
        },
        error: (err) => {
          console.error('Erreur lors de la suppression :', err);
          alert('La suppression a échoué.');
        }
      });
    }
  }

  onLike(publication: ExtendedPublication) {
    publication.likedByCurrentUser = !publication.likedByCurrentUser;
    // TODO: appeler service pour like/unlike en backend
  }

  toggleComments(publicationId: string) {
    const pub = this.publications.find(p => p.id === publicationId);
    if (pub) {
      pub.showComments = !pub.showComments;
    }
  }

  onDeleteComment(publicationId: string, commentId: string) {
    // TODO: Implémenter suppression de commentaire
  }
}