import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MarketingService {
  private readonly logger = new Logger(MarketingService.name);

  constructor(private prisma: PrismaService) {}

  async getActiveCampaign() {
    try {
      return await this.prisma.marketingCampaign.findFirst({
        where: { active: true },
        orderBy: { createdAt: 'desc' },
      });
    } catch (error) {
      this.logger.error('Failed to fetch active campaign', error);
      return null;
    }
  }

  async getAllCampaigns() {
    return this.prisma.marketingCampaign.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async createCampaign(data: any) {
    return this.prisma.marketingCampaign.create({
      data: {
        ...data,
        durations: data.durations || [],
      },
    });
  }

  async updateCampaign(id: string, data: any) {
    return this.prisma.marketingCampaign.update({
      where: { id },
      data,
    });
  }

  async deleteCampaign(id: string) {
    return this.prisma.marketingCampaign.delete({
      where: { id },
    });
  }
}
