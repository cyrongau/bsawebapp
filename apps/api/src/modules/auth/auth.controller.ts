import { Controller, Post, Body, UnauthorizedException, HttpCode, HttpStatus, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() body: any) {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    if (user.is2FAEnabled) {
      return { requires2FA: true, userId: user.id, email: user.email };
    }

    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() body: any) {
    const user = await this.usersService.create(body);
    // Auto-login after registration could be done here, or return success and let user login.
    const { passwordHash, twoFactorSecret, ...result } = user;
    return result;
  }

  @Post('2fa/generate')
  @UseGuards(JwtAuthGuard)
  async generate2FA(@Request() req: any) {
    const { otpauthUrl } = await this.authService.generateTwoFactorAuthenticationSecret(req.user);
    return this.authService.generateQrCodeDataURL(otpauthUrl);
  }

  @Post('2fa/verify')
  @HttpCode(HttpStatus.OK)
  async verify2FA(@Body() body: any) {
    // Standard verification for login
    const user = await this.usersService.findOne(body.email);
    if (!user) {
         throw new UnauthorizedException('Invalid user');
    }

    const isCodeValid = await this.authService.verifyTwoFactorAuthenticationCode(user, body.code);
    if (!isCodeValid) {
      throw new UnauthorizedException('Invalid authentication code');
    }

    return this.authService.login(user);
  }
}
