// Canvas Sprite & Procedural Art Generator for 29 Orchids Game

class SpriteRenderer {
    static drawGirl(ctx, x, y, width, height, isFacingRight, walkFrame = 0, isJumping = false) {
        ctx.save();
        ctx.translate(x + width / 2, y + height / 2);
        
        if (!isFacingRight) {
            ctx.scale(-1, 1);
        }

        const animY = isJumping ? -4 : Math.sin(walkFrame * 0.4);
        const legAngle = isJumping ? 0.5 : Math.sin(walkFrame * 0.3) * 0.4;

        // Shadow / Glow Aura under feet
        if (!isJumping) {
            ctx.beginPath();
            ctx.ellipse(0, height / 2 - 2, width / 2.5, 4, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
            ctx.fill();
        }

        ctx.translate(0, animY);

        // Legs (Pink/White socks & cute shoes)
        ctx.fillStyle = '#ffb3c6';
        // Left leg
        ctx.save();
        ctx.translate(-5, 8);
        ctx.rotate(legAngle);
        ctx.fillRect(-3, 0, 6, 12);
        ctx.fillStyle = '#333';
        ctx.fillRect(-4, 9, 8, 4); // Shoe
        ctx.restore();

        // Right leg
        ctx.fillStyle = '#ffb3c6';
        ctx.save();
        ctx.translate(5, 8);
        ctx.rotate(-legAngle);
        ctx.fillRect(-3, 0, 6, 12);
        ctx.fillStyle = '#333';
        ctx.fillRect(-4, 9, 8, 4); // Shoe
        ctx.restore();

        // Dress (Pastel Pink)
        ctx.fillStyle = '#ff5e97';
        ctx.beginPath();
        ctx.moveTo(-10, 8);
        ctx.lineTo(10, 8);
        ctx.lineTo(14, 20);
        ctx.lineTo(-14, 20);
        ctx.closePath();
        ctx.fill();

        // Torso / Sweater
        ctx.fillStyle = '#ff85a1';
        ctx.fillRect(-8, -4, 16, 12);

        // Head
        ctx.fillStyle = '#ffdfd3'; // Skin tone
        ctx.beginPath();
        ctx.arc(0, -12, 10, 0, Math.PI * 2);
        ctx.fill();

        // Cute Blush Eyes
        ctx.fillStyle = '#2b2d42';
        ctx.beginPath();
        ctx.arc(3, -13, 2, 0, Math.PI * 2); // Right eye
        ctx.arc(-3, -13, 2, 0, Math.PI * 2); // Left eye
        ctx.fill();

        // Eye highlights
        ctx.fillStyle = '#fff';
        ctx.fillRect(3.5, -14, 1, 1);
        ctx.fillRect(-2.5, -14, 1, 1);

        // Cute Pink Cheeks
        ctx.fillStyle = 'rgba(255, 94, 151, 0.6)';
        ctx.beginPath();
        ctx.arc(6, -10, 2.5, 0, Math.PI * 2);
        ctx.arc(-6, -10, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Smile
        ctx.strokeStyle = '#2b2d42';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, -10, 2.5, 0.1, Math.PI - 0.1);
        ctx.stroke();

        // Black Hair (Cute long hair with bangs & hair bow)
        ctx.fillStyle = '#1c1b29';
        
        // Hair top & back
        ctx.beginPath();
        ctx.arc(0, -14, 12, Math.PI * 0.85, Math.PI * 2.15);
        ctx.fill();

        // Long side hair strands
        ctx.fillRect(-12, -14, 5, 20);
        ctx.fillRect(7, -14, 5, 20);

        // Hair Bangs
        ctx.beginPath();
        ctx.moveTo(-10, -17);
        ctx.quadraticCurveTo(-4, -13, 0, -17);
        ctx.quadraticCurveTo(4, -13, 10, -17);
        ctx.lineTo(10, -22);
        ctx.lineTo(-10, -22);
        ctx.closePath();
        ctx.fill();

        // Cute Pink Hair Bow
        ctx.fillStyle = '#ff3b81';
        ctx.beginPath();
        ctx.ellipse(-7, -20, 4, 2.5, -0.4, 0, Math.PI * 2);
        ctx.ellipse(-1, -21, 4, 2.5, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(-4, -20.5, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    static drawBoy(ctx, x, y, width, height, isWaiting, isUnlocked, frame = 0) {
        ctx.save();
        ctx.translate(x + width / 2, y + height / 2);

        const animY = Math.sin(frame * 0.1) * 2;

        // Glowing heart aura if level unlocked
        if (isUnlocked) {
            ctx.save();
            ctx.shadowColor = '#ff5e97';
            ctx.shadowBlur = 15 + Math.sin(frame * 0.2) * 5;
            ctx.strokeStyle = 'rgba(255, 94, 151, 0.6)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, width * 0.7, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        } else {
            // Heart Shield lock aura
            ctx.fillStyle = 'rgba(157, 78, 223, 0.2)';
            ctx.beginPath();
            ctx.arc(0, 0, width * 0.65, 0, Math.PI * 2);
            ctx.fill();
            
            // Lock icon indicator
            ctx.fillStyle = '#ffbe0b';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('🔒', 0, -height / 2 - 8);
        }

        ctx.translate(0, animY);

        // Pants (Dark Blue)
        ctx.fillStyle = '#2b2d42';
        ctx.fillRect(-8, 6, 7, 16);
        ctx.fillRect(1, 6, 7, 16);

        // Shoes
        ctx.fillStyle = '#fff';
        ctx.fillRect(-9, 20, 8, 4);
        ctx.fillRect(1, 20, 8, 4);

        // Jacket / Shirt (Cool Navy & Cyan accent)
        ctx.fillStyle = '#3a86ff';
        ctx.fillRect(-9, -6, 18, 14);

        // Arms (Waving if unlocked)
        ctx.fillStyle = '#3a86ff';
        if (isUnlocked) {
            // Arms open / welcoming
            ctx.save();
            ctx.rotate(-0.4 + Math.sin(frame * 0.15) * 0.1);
            ctx.fillRect(-14, -6, 5, 12);
            ctx.restore();

            ctx.save();
            ctx.rotate(0.4 - Math.sin(frame * 0.15) * 0.1);
            ctx.fillRect(9, -6, 5, 12);
            ctx.restore();
        } else {
            ctx.fillRect(-13, -4, 4, 12);
            ctx.fillRect(9, -4, 4, 12);
        }

        // Head
        ctx.fillStyle = '#ffdfd3';
        ctx.beginPath();
        ctx.arc(0, -14, 10, 0, Math.PI * 2);
        ctx.fill();

        // Eyes & Smile
        ctx.fillStyle = '#2b2d42';
        ctx.beginPath();
        ctx.arc(-3, -15, 2, 0, Math.PI * 2);
        ctx.arc(3, -15, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#2b2d42';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, -12, 3, 0.1, Math.PI - 0.1);
        ctx.stroke();

        // Short Black Hair
        ctx.fillStyle = '#1a1a2e';
        ctx.beginPath();
        ctx.arc(0, -16, 11, Math.PI * 0.9, Math.PI * 2.1);
        ctx.fill();

        // Hair spikes
        ctx.beginPath();
        ctx.moveTo(-9, -18);
        ctx.lineTo(-4, -23);
        ctx.lineTo(0, -19);
        ctx.lineTo(5, -23);
        ctx.lineTo(9, -18);
        ctx.closePath();
        ctx.fill();

        // Heart above head if unlocked
        if (isUnlocked) {
            ctx.fillStyle = '#ff3b81';
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('💖', 0, -28 + Math.sin(frame * 0.2) * 3);
        }

        ctx.restore();
    }

    static drawOrchid(ctx, x, y, width, height, frame = 0) {
        ctx.save();
        ctx.translate(x + width / 2, y + height / 2);

        const floatY = Math.sin(frame * 0.1) * 3;
        ctx.translate(0, floatY);

        // Glow effect
        ctx.shadowColor = '#ff5e97';
        ctx.shadowBlur = 12 + Math.sin(frame * 0.15) * 4;

        // Orchid Petals (5 petals around center)
        ctx.fillStyle = '#ff70a6';
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 + frame * 0.02;
            ctx.save();
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.ellipse(0, -9, 5, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Inner Petals (Deep Pink)
        ctx.fillStyle = '#ff3b81';
        for (let i = 0; i < 3; i++) {
            const angle = (i * Math.PI * 2) / 3 - frame * 0.03;
            ctx.save();
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.ellipse(0, -5, 3.5, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Center Gold Stigma
        ctx.fillStyle = '#ffbe0b';
        ctx.beginPath();
        ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Sparkle Particles around orchid
        ctx.fillStyle = '#ffffff';
        const sX = Math.cos(frame * 0.15) * 14;
        const sY = Math.sin(frame * 0.15) * 14;
        ctx.fillRect(sX, sY, 2, 2);
        ctx.fillRect(-sX, -sY, 2, 2);

        ctx.restore();
    }

    static drawEnemy(ctx, type, x, y, width, height, frame = 0) {
        ctx.save();
        ctx.translate(x + width / 2, y + height / 2);

        const bobY = Math.sin(frame * 0.12) * 2;
        ctx.translate(0, bobY);

        if (type === 'cloud') {
            // Cute Naughty Cloud
            ctx.fillStyle = '#f8f9fa';
            ctx.shadowColor = '#4cc9f0';
            ctx.shadowBlur = 8;
            
            ctx.beginPath();
            ctx.arc(-10, 0, 10, 0, Math.PI * 2);
            ctx.arc(10, 0, 10, 0, Math.PI * 2);
            ctx.arc(0, -8, 12, 0, Math.PI * 2);
            ctx.fill();

            // Eyes
            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.arc(-5, -3, 2, 0, Math.PI * 2);
            ctx.arc(5, -3, 2, 0, Math.PI * 2);
            ctx.fill();

            // Blush
            ctx.fillStyle = '#ff85a1';
            ctx.beginPath();
            ctx.arc(-8, 1, 2, 0, Math.PI * 2);
            ctx.arc(8, 1, 2, 0, Math.PI * 2);
            ctx.fill();
        } 
        else if (type === 'slime') {
            // Cute Pink Slime
            const stretch = Math.sin(frame * 0.2) * 0.15;
            ctx.scale(1 + stretch, 1 - stretch);

            ctx.fillStyle = '#ff70a6';
            ctx.shadowColor = '#ff5e97';
            ctx.shadowBlur = 10;

            ctx.beginPath();
            ctx.arc(0, 0, width / 2 - 2, Math.PI, Math.PI * 2);
            ctx.lineTo(width / 2 - 2, height / 2 - 4);
            ctx.quadraticCurveTo(0, height / 2, -width / 2 + 2, height / 2 - 4);
            ctx.closePath();
            ctx.fill();

            // Eyes
            ctx.fillStyle = '#1c1b29';
            ctx.beginPath();
            ctx.arc(-4, -4, 2, 0, Math.PI * 2);
            ctx.arc(4, -4, 2, 0, Math.PI * 2);
            ctx.fill();
        }
        else if (type === 'spike') {
            // Cute Hazard Star
            ctx.rotate(frame * 0.05);
            ctx.fillStyle = '#9d4edf';
            ctx.shadowColor = '#c77dff';
            ctx.shadowBlur = 10;

            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
                const r = i % 2 === 0 ? width / 2 : width / 4;
                const angle = (i * Math.PI) / 4;
                ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
            }
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }

    static drawHeart(ctx, x, y, size = 12) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = '#ff3b81';
        ctx.shadowColor = '#ff5e97';
        ctx.shadowBlur = 8;

        ctx.beginPath();
        ctx.moveTo(0, size / 4);
        ctx.quadraticCurveTo(0, 0, size / 4, 0);
        ctx.quadraticCurveTo(size / 2, 0, size / 2, size / 4);
        ctx.quadraticCurveTo(size / 2, size / 2, 0, size);
        ctx.quadraticCurveTo(-size / 2, size / 2, -size / 2, size / 4);
        ctx.quadraticCurveTo(-size / 2, 0, -size / 4, 0);
        ctx.quadraticCurveTo(0, 0, 0, size / 4);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }

    static drawLoveLetter(ctx, x, y, width = 28, height = 24, frame = 0) {
        ctx.save();
        ctx.translate(x + width / 2, y + height / 2);

        const floatY = Math.sin(frame * 0.1) * 3;
        ctx.translate(0, floatY);

        // Soft Outer Glow
        ctx.shadowColor = 'rgba(255, 94, 151, 0.7)';
        ctx.shadowBlur = 10;

        // Envelope Base (Light Pastel Pink)
        ctx.fillStyle = '#fff0f5';
        ctx.fillRect(-width / 2, -height / 2, width, height);

        // Envelope Border
        ctx.strokeStyle = '#ff5e97';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-width / 2, -height / 2, width, height);

        // Envelope Flap Lines
        ctx.beginPath();
        ctx.moveTo(-width / 2, -height / 2);
        ctx.lineTo(0, 2);
        ctx.lineTo(width / 2, -height / 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-width / 2, height / 2);
        ctx.lineTo(-4, 0);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(width / 2, height / 2);
        ctx.lineTo(4, 0);
        ctx.stroke();

        // Wax Seal Heart in center
        ctx.fillStyle = '#ff3b81';
        ctx.beginPath();
        ctx.arc(-2.5, -2, 2.5, Math.PI, 0);
        ctx.arc(2.5, -2, 2.5, Math.PI, 0);
        ctx.lineTo(0, 3);
        ctx.closePath();
        ctx.fill();

        // Sparkle Particles around letter
        ctx.fillStyle = '#ffbe0b';
        const sX = Math.cos(frame * 0.18) * 16;
        const sY = Math.sin(frame * 0.18) * 16;
        ctx.fillRect(sX, sY, 2.5, 2.5);
        ctx.fillRect(-sX, -sY, 2.5, 2.5);

        ctx.restore();
    }
}
