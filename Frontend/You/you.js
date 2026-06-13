function initYouPage() {
    console.log('You page initialized');

    class YouPageManager {
        constructor() {
            this.user = null;
            this.commitments = [];
            this.init();
        }

        async init() {
            await this.loadUserData();
            await this.loadCommitments();
            this.calculateStats();
            this.displayActivity();
        }

        getToken() {
            return localStorage.getItem('token');
        }

        async loadUserData() {
            try {
                const firstName = localStorage.getItem('firstName');
                const lastName = localStorage.getItem('lastName');
                const email = localStorage.getItem('email') || 'user@example.com';
                const joinDate = localStorage.getItem('joinDate') || new Date().toISOString();

                this.user = {
                    firstName: firstName || 'User',
                    lastName: lastName || '',
                    email: email,
                    joinDate: new Date(joinDate)
                };

                this.displayUserInfo();
            } catch (error) {
                console.error('Error loading user data:', error);
            }
        }

        async loadCommitments() {
            try {
                const response = await fetch('http://localhost:3000/api/commitments', {
                    headers: {
                        'Authorization': `Bearer ${this.getToken()}`
                    }
                });

                if (!response.ok) throw new Error('Failed to load commitments');

                if (response.status === 204) {
                    this.commitments = [];
                } else {
                    this.commitments = await response.json();
                    this.commitments = this.commitments.map(commitment => ({
                        ...commitment,
                        steps: commitment.steps || []
                    }));
                }
            } catch (error) {
                console.error('Error loading commitments:', error);
            }
        }

        displayUserInfo() {
            const initials = `${this.user.firstName[0]}${this.user.lastName[0] || ''}`.toUpperCase();
            document.getElementById('userInitials').textContent = initials;
            document.getElementById('userName').textContent = `${this.user.firstName} ${this.user.lastName}`;
            document.getElementById('userEmail').textContent = this.user.email;

            const joinDate = this.user.joinDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
            document.getElementById('userJoinDate').textContent = `Joined ${joinDate}`;
        }

        calculateStats() {
            const total = this.commitments.length;
            const completed = this.commitments.filter(c => c.completed).length;
            const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

            // Calculate streaks
            const { currentStreak, longestStreak } = this.calculateStreaks();

            // Breakdown by type
            const shortTerm = this.commitments.filter(c => c.type === 'short-term');
            const longTerm = this.commitments.filter(c => c.type === 'long-term');
            const shortTermCompleted = shortTerm.filter(c => c.completed).length;
            const longTermCompleted = longTerm.filter(c => c.completed).length;

            // Update DOM
            document.getElementById('totalCommitments').textContent = total;
            document.getElementById('completedCommitments').textContent = completed;
            document.getElementById('completionRate').textContent = `${completionRate}%`;
            document.getElementById('currentStreak').textContent = currentStreak;
            document.getElementById('longestStreak').textContent = longestStreak;

            document.getElementById('shortTermCount').textContent = shortTerm.length;
            document.getElementById('shortTermCompleted').textContent = `${shortTermCompleted} completed`;
            document.getElementById('longTermCount').textContent = longTerm.length;
            document.getElementById('longTermCompleted').textContent = `${longTermCompleted} completed`;
        }

        calculateStreaks() {
            // Simple streak calculation based on completion date
            // A more sophisticated version would track daily progress
            
            let currentStreak = 0;
            let longestStreak = 0;
            let tempStreak = 0;

            const sortedByDate = [...this.commitments]
                .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

            sortedByDate.forEach(commitment => {
                if (commitment.completed) {
                    tempStreak++;
                    longestStreak = Math.max(longestStreak, tempStreak);
                } else {
                    tempStreak = 0;
                }
            });

            currentStreak = tempStreak;

            return { currentStreak, longestStreak };
        }

        displayActivity() {
            const activityList = document.getElementById('activityList');
            activityList.innerHTML = '';

            if (this.commitments.length === 0) {
                activityList.innerHTML = '<p class="empty-state">No activity yet. Create your first commitment!</p>';
                return;
            }

            // Show last 5 activities (most recent first)
            const recentActivities = [...this.commitments]
                .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                .slice(0, 5);

            recentActivities.forEach(commitment => {
                const activityItem = document.createElement('div');
                activityItem.className = `activity-item ${commitment.completed ? 'completed' : ''}`;

                const icon = commitment.completed ? '✓' : '→';
                const action = commitment.completed ? 'Completed' : 'Created';

                const createdDate = new Date(commitment.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });

                activityItem.innerHTML = `
                    <div class="activity-icon">${icon}</div>
                    <div class="activity-content">
                        <p class="activity-title">${action}: ${this.escapeHtml(commitment.title)}</p>
                        <p class="activity-date">${createdDate}</p>
                    </div>
                `;

                activityList.appendChild(activityItem);
            });
        }

        escapeHtml(text) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return text.replace(/[&<>"']/g, m => map[m]);
        }
    }

    const manager = new YouPageManager();
}