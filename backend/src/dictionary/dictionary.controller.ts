import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ValidateWordBodyDto } from './dto/validate-word-body.dto';
import { DictionaryService } from './dictionary.service';
import { ResponseDto } from 'src/common/dto/response.dto';

@Controller('dictionary')
export class DictionaryController {
  constructor(private readonly dictionaryService: DictionaryService) {}

  @Get()
  testEndpoint(): { message: string } {
    return { message: 'Dictionary endpoint is working!' };
  }

  @Post('validate')
  @HttpCode(200)
  validateWord(@Body() body: ValidateWordBodyDto): ResponseDto<{
    isValid: boolean;
    validWords: string[];
    invalidWords: string[];
  }> {
    const invalidWords: string[] = [];
    const validWords = body.words.filter((word) => {
      const isValid = this.dictionaryService.isValidWord(word);
      if (!isValid) {
        invalidWords.push(word);
      }
      return isValid;
    });
    const isValid = validWords.length === body.words.length;
    return new ResponseDto('Words validated successfully', 'success', {
      isValid,
      validWords,
      invalidWords,
    });
  }
}
